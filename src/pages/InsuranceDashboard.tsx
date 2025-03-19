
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

// Define types for the dashboard data
type Claim = {
  id: string;
  patient: string;
  amount: string;
  status: string;
  isNew?: boolean;
};

export const InsuranceDashboard = () => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [newClaimsCount, setNewClaimsCount] = useState(0);

  useEffect(() => {
    // Fetch all insurance applications
    const fetchClaims = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("insurance_applications")
          .select("id, status, coverage_amount, created_at, user_id")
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
  }, []);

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
          <p className="text-2xl font-bold text-medical-green">24</p>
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
            {loading ? "..." : 12 + newClaimsCount}
          </p>
          <p className="text-sm text-muted-foreground">
            Claims to review {newClaimsCount > 0 && `(${newClaimsCount} new)`}
          </p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Active Policies</h2>
            <Users className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">890</p>
          <p className="text-sm text-muted-foreground">Current month</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Total Processed</h2>
            <DollarSign className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">142</p>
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
                  claims.slice(0, 2).map((claim) => (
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
                    <TableCell colSpan={4} className="text-center">No claims found</TableCell>
                  </TableRow>
                )}
                <TableRow>
                  <TableCell>Robert Brown</TableCell>
                  <TableCell>CLM-2024-001</TableCell>
                  <TableCell>$1,500</TableCell>
                  <TableCell>Pending Review</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Lisa Wilson</TableCell>
                  <TableCell>CLM-2024-002</TableCell>
                  <TableCell>$2,800</TableCell>
                  <TableCell>Approved</TableCell>
                </TableRow>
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
                  <p className="font-medium">New Claim Submission</p>
                  <p className="text-sm text-muted-foreground">Claim CLM-2024-003 requires immediate review</p>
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
