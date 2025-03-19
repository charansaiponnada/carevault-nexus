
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

export const Claims = () => {
  const { user } = useAuth();
  const [isInsuranceRole, setIsInsuranceRole] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);

  // Check if user has insurance role which should manage mappings
  useEffect(() => {
    if (user && user.role === 'insurance') {
      setIsInsuranceRole(true);
    } else {
      setIsInsuranceRole(false);
    }
  }, [user]);

  const handleShowDetails = (claimId: string) => {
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
                  <TableRow>
                    <TableCell>CL001</TableCell>
                    <TableCell>John Doe</TableCell>
                    <TableCell>May 12, 2024</TableCell>
                    <TableCell>$500</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-amber-100 text-amber-800">
                        Pending
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => handleShowDetails('CL001')}>
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>CL002</TableCell>
                    <TableCell>Jane Smith</TableCell>
                    <TableCell>May 10, 2024</TableCell>
                    <TableCell>$1,200</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        Approved
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => handleShowDetails('CL002')}>
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>CL003</TableCell>
                    <TableCell>Robert Johnson</TableCell>
                    <TableCell>May 9, 2024</TableCell>
                    <TableCell>$750</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-red-100 text-red-800">
                        Rejected
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => handleShowDetails('CL003')}>
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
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
              This is a placeholder for claim details. In a real app, this would show the full claim information.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium">Claim ID: {selectedClaimId}</h4>
              <p className="text-sm text-muted-foreground">Submitted on May 12, 2024</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium">Patient:</p>
                <p className="text-sm">John Doe</p>
              </div>
              <div>
                <p className="text-sm font-medium">Insurance Provider:</p>
                <p className="text-sm">MediCare Plus</p>
              </div>
              <div>
                <p className="text-sm font-medium">Service Date:</p>
                <p className="text-sm">May 5, 2024</p>
              </div>
              <div>
                <p className="text-sm font-medium">Amount:</p>
                <p className="text-sm">$500.00</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium">Diagnosis:</p>
              <p className="text-sm">General consultation and blood test</p>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setShowDialog(false)}>
                Close
              </Button>
              <Button>Update Status</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
