
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { Upload, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  patientName: z.string().min(2, { message: "Patient name is required" }),
  policyNumber: z.string().min(5, { message: "Valid policy number is required" }),
  claimType: z.string().min(1, { message: "Claim type is required" }),
  amount: z.string().refine(
    (val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0,
    { message: "Amount must be a positive number" }
  ),
  description: z.string().min(10, { message: "Please provide at least 10 characters for the claim description" }),
});

export const ClaimSubmission = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientName: "",
      policyNumber: "",
      claimType: "",
      amount: "",
      description: "",
    },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    // Generate a unique claim ID
    const claimId = `CLM-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`;
    
    // Create a new claim object
    const newClaim = {
      id: claimId,
      patient: values.patientName,
      amount: `$${parseFloat(values.amount).toLocaleString()}`,
      status: 'Pending',
      documents: uploadedFiles.length,
      score: Math.floor(Math.random() * 30) + 60, // Random score between 60-90
      description: values.description,
      claimType: values.claimType,
      date: new Date().toISOString(),
    };
    
    // Store in localStorage
    const existingClaims = JSON.parse(localStorage.getItem('medbridge_claims') || '[]');
    localStorage.setItem('medbridge_claims', JSON.stringify([...existingClaims, newClaim]));
    
    // Simulate processing
    setTimeout(() => {
      setIsSubmitting(false);
      
      toast({
        title: "Claim Submitted Successfully",
        description: `Your claim ${claimId} has been submitted and is being processed.`,
      });
      
      // Navigate to the dashboard
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Submit Insurance Claim</h1>
        <p className="text-muted-foreground">Complete the form below to file a new insurance claim</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Claim Details</CardTitle>
              <CardDescription>Provide information about your medical claim</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="patientName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Patient Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Full name of the patient" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="policyNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Policy Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Your insurance policy number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="claimType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Claim Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select claim type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="hospitalization">Hospitalization</SelectItem>
                            <SelectItem value="outpatient">Outpatient Care</SelectItem>
                            <SelectItem value="medication">Medication</SelectItem>
                            <SelectItem value="dental">Dental</SelectItem>
                            <SelectItem value="vision">Vision</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Claim Amount</FormLabel>
                        <FormControl>
                          <Input type="text" placeholder="0.00" {...field} />
                        </FormControl>
                        <FormDescription>Enter the total amount you're claiming in USD</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Claim Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please describe the reason for this claim and any relevant details"
                            className="min-h-32"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="space-y-4">
                    <FormLabel>Supporting Documents</FormLabel>
                    <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-4 text-medical-blue" />
                      <p className="mb-2">Drag and drop files here or click to browse</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Upload medical reports, bills, prescriptions or any other relevant documents
                      </p>
                      <Input 
                        type="file" 
                        className="hidden" 
                        id="file-upload" 
                        onChange={handleFileUpload} 
                        multiple 
                      />
                      <Button
                        variant="outline"
                        onClick={() => document.getElementById('file-upload')?.click()}
                        type="button"
                      >
                        Select Files
                      </Button>
                    </div>
                    
                    {/* Display uploaded files */}
                    {uploadedFiles.length > 0 && (
                      <div className="border rounded-lg p-4 space-y-2">
                        <p className="font-medium">Uploaded Files:</p>
                        <ul className="space-y-2">
                          {uploadedFiles.map((file, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <CheckCircle2 className="h-4 w-4 text-medical-green" />
                              <span className="text-sm">{file.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-medical-blue hover:bg-medical-green" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Claim"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Claim Submission Guide</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Required Documents</h3>
                <ul className="text-sm mt-2 space-y-2 list-disc pl-4">
                  <li>Medical Bills & Receipts</li>
                  <li>Doctor's Prescription</li>
                  <li>Medical Reports</li>
                  <li>Hospitalization Records (if applicable)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold">Processing Timeline</h3>
                <p className="text-sm mt-2">Claims are typically processed within 7-10 business days. Auto-approved claims may be processed faster.</p>
              </div>
              
              <div>
                <h3 className="font-semibold">Need Help?</h3>
                <p className="text-sm mt-2">Contact our support team at support@medbridge.com or call us at 1-800-MED-HELP.</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View Claim History</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};
