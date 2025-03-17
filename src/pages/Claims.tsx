
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileCheck, FileX, FilePlus, AlertTriangle, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { ClaimRejectionDialog } from "@/components/insurance/ClaimRejectionDialog";

type Claim = {
  id: string;
  patient: string;
  amount: string;
  status: string;
  documents: number;
  score: number;
  description?: string;
  claimType?: string;
  date?: string;
};

export const Claims = () => {
  // Initial claims data
  const initialClaims: Claim[] = [
    { id: 'CLM-2024-001', patient: 'Robert Brown', amount: '$1,500', status: 'Pending', documents: 3, score: 72 },
    { id: 'CLM-2024-002', patient: 'Lisa Wilson', amount: '$2,800', status: 'Approved', documents: 5, score: 89 },
    { id: 'CLM-2024-003', patient: 'Michael Johnson', amount: '$950', status: 'Rejected', documents: 2, score: 45 },
    { id: 'CLM-2024-004', patient: 'Emma Davis', amount: '$3,200', status: 'Under Review', documents: 4, score: 67 },
    { id: 'CLM-2024-005', patient: 'Ryan Taylor', amount: '$1,750', status: 'Auto-Approved', documents: 6, score: 91 },
  ];
  
  const [claims, setClaims] = useState<Claim[]>(initialClaims);
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<{id: string, patient: string} | null>(null);

  // Load claims from localStorage on component mount
  useEffect(() => {
    const storedClaims = localStorage.getItem('medbridge_claims');
    if (storedClaims) {
      const parsedClaims = JSON.parse(storedClaims);
      setClaims([...initialClaims, ...parsedClaims]);
    }
  }, []);

  // Save updated claims to localStorage whenever they change
  useEffect(() => {
    // Only save user-submitted claims, not the initial ones
    const userSubmittedClaims = claims.filter(claim => !initialClaims.some(ic => ic.id === claim.id));
    if (userSubmittedClaims.length > 0) {
      localStorage.setItem('medbridge_claims', JSON.stringify(userSubmittedClaims));
    }
  }, [claims]);

  const handleApprove = (id: string) => {
    setClaims(
      claims.map(claim => 
        claim.id === id ? { ...claim, status: 'Approved' } : claim
      )
    );
    toast({
      title: "Claim Approved",
      description: `Claim ${id} has been approved successfully.`,
    });
  };

  const handleReject = (id: string, patient: string) => {
    setSelectedClaim({id, patient});
    setRejectionDialogOpen(true);
  };

  const handleRejectConfirmed = () => {
    if (selectedClaim) {
      setClaims(
        claims.map(claim => 
          claim.id === selectedClaim.id ? { ...claim, status: 'Rejected' } : claim
        )
      );
    }
  };

  const handleRequestInfo = (id: string) => {
    toast({
      title: "Additional Information Requested",
      description: `Request for additional information sent for claim ${id}.`,
    });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Approved':
        return <Badge className="bg-green-500 hover:bg-green-600">{status}</Badge>;
      case 'Auto-Approved':
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">{status}</Badge>;
      case 'Rejected':
        return <Badge className="bg-red-500 hover:bg-red-600">{status}</Badge>;
      case 'Pending':
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">{status}</Badge>;
      case 'Under Review':
        return <Badge className="bg-blue-500 hover:bg-blue-600">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Insurance Claims Management</h1>
        <p className="text-muted-foreground">Process and track patient claims</p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="mb-2">
          <TabsTrigger value="all">All Claims</TabsTrigger>
          <TabsTrigger value="pending">Pending Review</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold">New Claims</h2>
              <FilePlus className="h-5 w-5 text-medical-blue" />
            </div>
            <p className="text-2xl font-bold text-medical-green">{claims.filter(c => c.status === 'Pending').length}</p>
            <p className="text-sm text-muted-foreground">Today</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold">Pending Review</h2>
              <Clock className="h-5 w-5 text-medical-blue" />
            </div>
            <p className="text-2xl font-bold text-medical-green">
              {claims.filter(c => c.status === 'Pending' || c.status === 'Under Review').length}
            </p>
            <p className="text-sm text-muted-foreground">Requires attention</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold">Auto-Approved</h2>
              <FileCheck className="h-5 w-5 text-medical-blue" />
            </div>
            <p className="text-2xl font-bold text-medical-green">15</p>
            <p className="text-sm text-muted-foreground">Via smart contract</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold">Flagged Claims</h2>
              <AlertTriangle className="h-5 w-5 text-medical-blue" />
            </div>
            <p className="text-2xl font-bold text-medical-green">4</p>
            <p className="text-sm text-muted-foreground">Potential issues</p>
          </Card>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Insurance Score</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {claims.map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell className="font-medium">{claim.id}</TableCell>
                    <TableCell>{claim.patient}</TableCell>
                    <TableCell>{claim.amount}</TableCell>
                    <TableCell>{getStatusBadge(claim.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                          <div 
                            className={`h-2.5 rounded-full ${
                              claim.score >= 80 ? 'bg-green-500' : 
                              claim.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${claim.score}%` }}
                          ></div>
                        </div>
                        <span className="text-xs">{claim.score}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-green-600 border-green-600 hover:bg-green-50"
                          onClick={() => handleApprove(claim.id)}
                        >
                          <FileCheck className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() => handleReject(claim.id, claim.patient)}
                        >
                          <FileX className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleRequestInfo(claim.id)}
                        >
                          More Info
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Insurance Score</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {claims.filter(claim => claim.status === 'Pending' || claim.status === 'Under Review').map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell className="font-medium">{claim.id}</TableCell>
                    <TableCell>{claim.patient}</TableCell>
                    <TableCell>{claim.amount}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                          <div 
                            className={`h-2.5 rounded-full ${
                              claim.score >= 80 ? 'bg-green-500' : 
                              claim.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${claim.score}%` }}
                          ></div>
                        </div>
                        <span className="text-xs">{claim.score}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-green-600 border-green-600 hover:bg-green-50"
                          onClick={() => handleApprove(claim.id)}
                        >
                          <FileCheck className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() => handleReject(claim.id, claim.patient)}
                        >
                          <FileX className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleRequestInfo(claim.id)}
                        >
                          More Info
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Approval Type</TableHead>
                  <TableHead>Date Approved</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {claims.filter(claim => claim.status === 'Approved' || claim.status === 'Auto-Approved').map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell className="font-medium">{claim.id}</TableCell>
                    <TableCell>{claim.patient}</TableCell>
                    <TableCell>{claim.amount}</TableCell>
                    <TableCell>{getStatusBadge(claim.status)}</TableCell>
                    <TableCell>March 15, 2025</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Date Rejected</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {claims.filter(claim => claim.status === 'Rejected').map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell className="font-medium">{claim.id}</TableCell>
                    <TableCell>{claim.patient}</TableCell>
                    <TableCell>{claim.amount}</TableCell>
                    <TableCell>Insufficient documentation</TableCell>
                    <TableCell>March 14, 2025</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>

      {selectedClaim && (
        <ClaimRejectionDialog
          isOpen={rejectionDialogOpen}
          onClose={() => {
            setRejectionDialogOpen(false);
            handleRejectConfirmed();
          }}
          claimId={selectedClaim.id}
          patientName={selectedClaim.patient}
        />
      )}
    </div>
  );
};
