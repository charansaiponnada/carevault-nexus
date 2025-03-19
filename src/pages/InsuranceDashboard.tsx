
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, FileCheck, AlertTriangle, Bell, Users } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

// Define types for the dashboard data
type Claim = {
  id: string;
  patient: string;
  amount: string;
  status: string;
  isNew?: boolean;
  patient_id?: string;
};

export const InsuranceDashboard = () => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [newClaimsCount, setNewClaimsCount] = useState(0);
  const { user } = useAuth();

  useEffect(() => {
    // Only fetch claims if we have a logged-in user
    if (!user) return;

    // Fetch all insurance applications for patients mapped to this agent
    const fetchClaims = async () => {
      try {
        setLoading(true);
        
        // Get all patients mapped to this insurance agent
        const { data: mappings, error: mappingError } = await supabase
          .from("agent_patient_mapping")
          .select("patient_id")
          .eq("agent_id", user.id);
        
        if (mappingError) {
          throw mappingError;
        }

        // If no mappings found, show empty state
        if (!mappings || mappings.length === 0) {
          setClaims([]);
          setLoading(false);
          return;
        }

        // Extract patient IDs from mappings
        const patientIds = mappings.map(mapping => mapping.patient_id);

        // Fetch insurance applications for these patients
        const { data, error } = await supabase
          .from("insurance_applications")
          .select("id, status, coverage_amount, created_at, user_id")
          .in("user_id", patientIds)
          .order("created_at", { ascending: false });
        
        if (error) {
          throw error;
        }

        // Calculate which claims are new (less than 24 hours old)
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        
        // Transform the data and mark new claims
        const processedClaims = await Promise.all(
          (data || []).map(async (claim) => {
            // Get patient info
            const { data: userData } = await supabase
              .from("profiles")
              .select("first_name, last_name")
              .eq("id", claim.user_id)
              .single();
            
            const patientName = userData ? 
              `${userData.first_name} ${userData.last_name}` : 
              "Unknown Patient";

            const createdAt = new Date(claim.created_at);
            const isNew = createdAt > oneDayAgo;
            
            return {
              id: claim.id,
              patient: patientName,
              patient_id: claim.user_id,
              amount: `$${claim.coverage_amount.toLocaleString()}`,
              status: claim.status,
              isNew: isNew
            };
          })
        );

        setClaims(processedClaims);
        const newClaims = processedClaims.filter(claim => claim.isNew);
        setNewClaimsCount(newClaims.length);
        
        // Show toast notification if there are new claims
        if (newClaims.length > 0) {
          toast({
            title: "New Claims Alert",
            description: `You have ${newClaims.length} new insurance claims to review`,
          });
        }
      } catch (error) {
        console.error("Error fetching claims:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();

    // Set up real-time subscription for new claims
    const channel = supabase
      .channel('insurance_changes')
      .on('postgres_changes', 
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'insurance_applications' 
        },
        (payload) => {
          toast({
            title: "New Claim Received",
            description: "A new insurance claim has been submitted.",
            variant: "default",
          });
          
          // Refresh claims data
          fetchClaims();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Insurance Dashboard</h1>
        <p className="text-muted-foreground">Monitor claims and policy status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Active Claims</h2>
            <FileCheck className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">
            {loading ? "..." : claims.filter(c => c.status === "In Process").length}
          </p>
          <p className="text-sm text-muted-foreground">Claims in process</p>
        </Card>

        <Card className={`p-6 hover:shadow-lg transition-shadow ${newClaimsCount > 0 ? 'border-2 border-red-500' : ''}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold">Pending Review</h2>
              {newClaimsCount > 0 && (
                <Badge className="bg-red-500 animate-pulse">New</Badge>
              )}
            </div>
            <AlertTriangle className={`h-5 w-5 ${newClaimsCount > 0 ? 'text-red-500' : 'text-medical-blue'}`} />
          </div>
          <p className="text-2xl font-bold text-medical-green">
            {loading ? "..." : claims.filter(c => c.status === "Pending").length}
          </p>
          <p className="text-sm text-muted-foreground">
            Claims to review {newClaimsCount > 0 && `(${newClaimsCount} new)`}
          </p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Assigned Patients</h2>
            <Users className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">
            {loading ? "..." : new Set(claims.map(c => c.patient_id)).size}
          </p>
          <p className="text-sm text-muted-foreground">Under your management</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Total Processed</h2>
            <DollarSign className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">
            {loading ? "..." : claims.filter(c => c.status === "Approved" || c.status === "Rejected").length}
          </p>
          <p className="text-sm text-muted-foreground">Claims this month</p>
        </Card>
      </div>

      <div className="mb-6">
        <Link to="/claims">
          <Button className="bg-medical-blue hover:bg-medical-green transition-colors">
            Manage All Claims
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="claims" className="space-y-4">
        <TabsList>
          <TabsTrigger value="claims">Claim Requests</TabsTrigger>
          <TabsTrigger value="policies">Policy Management</TabsTrigger>
          <TabsTrigger value="patients">My Patients</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="claims" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">Loading claims...</TableCell>
                  </TableRow>
                ) : claims.length > 0 ? (
                  claims.slice(0, 5).map((claim) => (
                    <TableRow key={claim.id} className={claim.isNew ? 'bg-amber-50' : ''}>
                      <TableCell className="font-medium flex items-center gap-2">
                        {claim.patient}
                        {claim.isNew && <Badge className="bg-red-500">New</Badge>}
                      </TableCell>
                      <TableCell>{claim.id.substring(0, 8)}</TableCell>
                      <TableCell>{claim.amount}</TableCell>
                      <TableCell>{claim.status}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">
                      No claims found. You may need to map patients to your account.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="policies" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Premium</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>POL-2024-156</TableCell>
                  <TableCell>Family Plan</TableCell>
                  <TableCell>$350/month</TableCell>
                  <TableCell>Active</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>POL-2024-157</TableCell>
                  <TableCell>Individual Plan</TableCell>
                  <TableCell>$200/month</TableCell>
                  <TableCell>Renewal Due</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="patients" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Assigned Patients</h3>
              <p className="text-sm text-muted-foreground">Patients you are managing</p>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Policy Type</TableHead>
                  <TableHead>Active Claims</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">Loading patients...</TableCell>
                  </TableRow>
                ) : claims.length > 0 ? (
                  Array.from(new Set(claims.map(claim => claim.patient_id))).map((patientId, index) => {
                    const patientClaims = claims.filter(claim => claim.patient_id === patientId);
                    const patient = patientClaims[0];
                    return (
                      <TableRow key={`patient-${index}`}>
                        <TableCell>{patient.patient}</TableCell>
                        <TableCell>Family Health</TableCell>
                        <TableCell>{patientClaims.filter(c => c.status === "Pending" || c.status === "In Process").length}</TableCell>
                        <TableCell>
                          <Link to={`/claims?patient=${patientId}`}>
                            <Button variant="outline" size="sm">View Claims</Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">No patients assigned to you yet.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-4">
              {newClaimsCount > 0 && (
                <div className="flex items-start gap-4 p-4 bg-amber-50 border-l-4 border-red-500 rounded-lg animate-pulse">
                  <AlertTriangle className="h-5 w-5 text-red-500 mt-1" />
                  <div>
                    <p className="font-medium">New Claims Alert!</p>
                    <p className="text-sm text-muted-foreground">
                      {newClaimsCount} new insurance claims require your immediate review
                    </p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <Bell className="h-5 w-5 text-medical-blue mt-1" />
                <div>
                  <p className="font-medium">Patient Assignment Update</p>
                  <p className="text-sm text-muted-foreground">You have been assigned to new patients</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <Bell className="h-5 w-5 text-medical-blue mt-1" />
                <div>
                  <p className="font-medium">Policy Renewal Alert</p>
                  <p className="text-sm text-muted-foreground">5 policies due for renewal next week</p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
