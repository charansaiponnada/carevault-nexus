
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, UploadCloud } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

export const InsuranceApplicationForm = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [fileNames, setFileNames] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    insuranceType: "",
    coverageAmount: "",
    medicalHistory: "",
    hasPriorConditions: "",
    priorConditionsDetails: "",
    occupation: "",
    smoker: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setUploading(true);
    const newUploadedFiles = [...uploadedFiles];
    const newFileNames = [...fileNames];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split('.').pop();
        const fileName = `${uuidv4()}.${fileExt}`;
        const filePath = `${user?.id}/${fileName}`;

        let { error: uploadError } = await supabase.storage
          .from('insurance_documents')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        newUploadedFiles.push(filePath);
        newFileNames.push(file.name);
      }

      setUploadedFiles(newUploadedFiles);
      setFileNames(newFileNames);

      toast({
        title: "Files uploaded successfully",
        description: `${files.length} file(s) uploaded`,
      });
    } catch (error: any) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error.message || "Failed to upload files",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to submit an application",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase
        .from("insurance_applications")
        .insert({
          user_id: user.id,
          insurance_type: formData.insuranceType,
          coverage_amount: parseFloat(formData.coverageAmount),
          medical_history: formData.medicalHistory,
          has_prior_conditions: formData.hasPriorConditions === "yes",
          prior_conditions_details: formData.priorConditionsDetails,
          occupation: formData.occupation,
          smoker: formData.smoker === "yes",
          document_paths: uploadedFiles,
          document_names: fileNames,
          status: "Pending"
        })
        .select();

      if (error) throw error;

      toast({
        title: "Application submitted",
        description: "Your insurance application has been submitted successfully and is pending review",
      });

      // Reset form
      setFormData({
        insuranceType: "",
        coverageAmount: "",
        medicalHistory: "",
        hasPriorConditions: "",
        priorConditionsDetails: "",
        occupation: "",
        smoker: "",
      });
      setUploadedFiles([]);
      setFileNames([]);
    } catch (error: any) {
      console.error("Submission error:", error);
      toast({
        title: "Submission failed",
        description: error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Insurance Application</CardTitle>
        <CardDescription>
          Fill out the form below to apply for health insurance coverage
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="insuranceType">Insurance Type</Label>
                <Select 
                  name="insuranceType"
                  value={formData.insuranceType}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, insuranceType: value }))}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select insurance type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic Coverage</SelectItem>
                    <SelectItem value="standard">Standard Coverage</SelectItem>
                    <SelectItem value="premium">Premium Coverage</SelectItem>
                    <SelectItem value="family">Family Plan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="coverageAmount">Coverage Amount ($)</Label>
                <Input 
                  id="coverageAmount"
                  name="coverageAmount"
                  type="number"
                  value={formData.coverageAmount}
                  onChange={handleInputChange}
                  placeholder="Enter coverage amount"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="occupation">Occupation</Label>
              <Input 
                id="occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleInputChange}
                placeholder="Enter your occupation"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="medicalHistory">Brief Medical History</Label>
              <Textarea 
                id="medicalHistory"
                name="medicalHistory"
                value={formData.medicalHistory}
                onChange={handleInputChange}
                placeholder="Provide a brief summary of your medical history"
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Do you have any pre-existing medical conditions?</Label>
              <RadioGroup 
                value={formData.hasPriorConditions} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, hasPriorConditions: value }))}
                required
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="priorConditions-yes" />
                  <Label htmlFor="priorConditions-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="priorConditions-no" />
                  <Label htmlFor="priorConditions-no">No</Label>
                </div>
              </RadioGroup>
            </div>

            {formData.hasPriorConditions === "yes" && (
              <div className="space-y-2">
                <Label htmlFor="priorConditionsDetails">Details of Pre-existing Conditions</Label>
                <Textarea 
                  id="priorConditionsDetails"
                  name="priorConditionsDetails"
                  value={formData.priorConditionsDetails}
                  onChange={handleInputChange}
                  placeholder="Please provide details about your pre-existing medical conditions"
                  rows={3}
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label>Are you a smoker?</Label>
              <RadioGroup 
                value={formData.smoker} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, smoker: value }))}
                required
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="smoker-yes" />
                  <Label htmlFor="smoker-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="smoker-no" />
                  <Label htmlFor="smoker-no">No</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Upload Supporting Documents</Label>
              <div className="grid w-full items-center gap-1.5">
                <Label
                  htmlFor="document-upload"
                  className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100"
                >
                  {uploading ? (
                    <Loader2 className="h-10 w-10 text-gray-400 animate-spin" />
                  ) : (
                    <>
                      <UploadCloud className="h-10 w-10 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        ID, medical documents, or other supporting documents
                      </p>
                    </>
                  )}
                </Label>
                <Input
                  id="document-upload"
                  type="file"
                  className="hidden"
                  multiple
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
              </div>
              {fileNames.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm font-medium">Uploaded files:</p>
                  <ul className="text-sm text-muted-foreground">
                    {fileNames.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isSubmitting || uploading} className="w-full">
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
