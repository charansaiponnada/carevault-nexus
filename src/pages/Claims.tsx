
import React, { useState, useEffect } from 'react';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AgentPatientMappings } from '@/components/insurance/AgentPatientMappings';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';

type Claim = {
  id: string;
  patient_name: string;
  submission_date: string;
  amount: number;
  status: string;
  diagnosis: string;
  service_date: string;
  insurance_provider: string;
};

export const Claims = () => {
  const { user } = useAuth();
  const [isInsuranceRole, setIsInsuranceRole] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

  // Check if user has insurance role which should manage mappings
  useEffect(() => {
    if (user && user.role === 'insurance') {
      setIsInsuranceRole(true);
    } else {
      setIsInsuranceRole(false);
    }
  }, [user]);

  // Fetch insurance claims from Supabase
  const { data: claims, isLoading } = useQuery({
    queryKey: ['claims'],
    queryFn: async () => {
      // First query the insurance_claims table
      const { data, error } = await supabase
        .from('insurance_claims')
        .select(`
          id, 
          amount, 
          status, 
          submission_date,
          service_date,
          diagnosis,
          insurance_provider,
          patient_id
        `)
        .order('submission_date', { ascending: false });
      
      if (error) throw error;
      
      // Then get patient names from profiles table
      const claimsWithPatientNames = await Promise.all(data.map(async (claim) => {
        const { data: patientData, error: patientError } = await supabase
          .from('profiles')
          .select('first_name, last_name')
          .eq('id', claim.patient_id)
          .single();
        
        if (patientError || !patientData) {
          return {
            ...claim,
            patient_name: 'Unknown Patient',
            submission_date: new Date(claim.submission_date).toLocaleDateString(),
            service_date: new Date(claim.service_date).toLocaleDateString()
          };
        }
        
        return {
          ...claim,
          patient_name: `${patientData.first_name} ${patientData.last_name}`,
          submission_date: new Date(claim.submission_date).toLocaleDateString(),
          service_date: new Date(claim.service_date).toLocaleDateString()
        };
      }));
      
      return claimsWithPatientNames;
    },
    enabled: !!user // Only run query when user is authenticated
  });

  const handleShowDetails = (claimId: string) => {
    const claim = claims?.find(c => c.id === claimId) || null;
    setSelectedClaim(claim);
    setSelectedClaimId(claimId);
    setShowDialog(true);
  };

  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold">Claims Management</h1>
        <p className="text-muted-foreground">
          Review and manage insurance claims
        </p>
      </div>

      <Tabs defaultValue="claims" className="space-y-4">
        <TabsList>
          <TabsTrigger value="claims">Claims List</TabsTrigger>
          {isInsuranceRole && <TabsTrigger value="mappings">Agent-Patient Mappings</TabsTrigger>}
        </TabsList>

        <TabsContent value="claims" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Claims</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-4">Loading claims...</div>
              ) : claims && claims.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Submission Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {claims.map(claim => (
                      <TableRow key={claim.id}>
                        <TableCell>{claim.id.substring(0, 8)}...</TableCell>
                        <TableCell>{claim.patient_name}</TableCell>
                        <TableCell>{claim.submission_date}</TableCell>
                        <TableCell>${claim.amount}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            claim.status === 'Approved' ? "bg-green-100 text-green-800" : 
                            claim.status === 'Rejected' ? "bg-red-100 text-red-800" : 
                            "bg-amber-100 text-amber-800"
                          }>
                            {claim.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => handleShowDetails(claim.id)}>
                            {claim.status === 'Pending' ? 'Review' : 'Details'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  No claims found. Submit a new claim using the button below.
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Link to="/claim-submission">
              <Button>Submit New Claim</Button>
            </Link>
          </div>
        </TabsContent>

        {isInsuranceRole && (
          <TabsContent value="mappings">
            <AgentPatientMappings />
          </TabsContent>
        )}
      </Tabs>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Claim Details</DialogTitle>
            <DialogDescription>
              Full information about the selected claim
            </DialogDescription>
          </DialogHeader>
          {selectedClaim ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-medium">Claim ID: {selectedClaim.id.substring(0, 8)}...</h4>
                <p className="text-sm text-muted-foreground">Submitted on {selectedClaim.submission_date}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium">Patient:</p>
                  <p className="text-sm">{selectedClaim.patient_name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Insurance Provider:</p>
                  <p className="text-sm">{selectedClaim.insurance_provider}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Service Date:</p>
                  <p className="text-sm">{selectedClaim.service_date}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Amount:</p>
                  <p className="text-sm">${selectedClaim.amount.toFixed(2)}</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium">Diagnosis:</p>
                <p className="text-sm">{selectedClaim.diagnosis}</p>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setShowDialog(false)}>
                  Close
                </Button>
                {selectedClaim.status === 'Pending' && (
                  <Button>Update Status</Button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-4">Loading claim details...</div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
