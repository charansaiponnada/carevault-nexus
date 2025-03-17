
import React, { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ClaimRejectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  claimId: string;
  patientName: string;
}

export function ClaimRejectionDialog({ isOpen, onClose, claimId, patientName }: ClaimRejectionDialogProps) {
  const [reason, setReason] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!reason) {
      toast({
        title: "Error",
        description: "Please provide a reason for rejection",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    // Simulate sending notification to hospital and patient
    setTimeout(() => {
      toast({
        title: "Notifications Sent",
        description: `Hospital and ${patientName} have been notified about claim ${claimId} rejection`,
      });
      setLoading(false);
      onClose();
      // Reset form
      setReason("");
      setAdditionalInfo("");
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 text-red-500">
            <AlertTriangle className="h-5 w-5" />
            <DialogTitle>Reject Claim {claimId}</DialogTitle>
          </div>
          <DialogDescription>
            This will send a notification to both the hospital and {patientName}. 
            Please provide a reason for rejection.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <p className="text-sm font-medium">Rejection Reason</p>
            <Textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Insufficient documentation, Policy exclusion, etc."
              className="h-24"
            />
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium">Additional Information (Optional)</p>
            <Textarea 
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)} 
              placeholder="Provide any additional details or instructions..."
              className="h-24"
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button 
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            className="bg-red-500 hover:bg-red-600"
            disabled={loading}
          >
            <Send className="mr-2 h-4 w-4" />
            {loading ? "Sending..." : "Send Notification"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
