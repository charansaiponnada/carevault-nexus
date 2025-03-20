
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  patient_id: z.string().uuid({ message: "Please select a patient" }),
  agent_id: z.string().uuid({ message: "Please select an insurance agent" }),
});

type FormData = z.infer<typeof formSchema>;

// Adding the onMappingCreated prop to the component props
interface AgentPatientMappingFormProps {
  onMappingCreated?: () => void;
}

export function AgentPatientMappingForm({ onMappingCreated }: AgentPatientMappingFormProps) {
  const [patients, setPatients] = useState<{ id: string; name: string }[]>([]);
  const [agents, setAgents] = useState<{ id: string; name: string; company?: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patient_id: "",
      agent_id: "",
    },
  });

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      try {
        // Fetch patients
        const { data: patientData, error: patientError } = await supabase
          .from("profiles")
          .select("id, first_name, last_name")
          .eq("role", "patient");
        
        if (patientError) throw patientError;

        // Fetch agents
        const { data: agentData, error: agentError } = await supabase
          .from("profiles")
          .select("id, first_name, last_name, company_name")
          .eq("role", "insurance_agent");
        
        if (agentError) throw agentError;

        setPatients(patientData.map(patient => ({
          id: patient.id,
          name: `${patient.first_name} ${patient.last_name}`
        })));

        setAgents(agentData.map(agent => ({
          id: agent.id,
          name: `${agent.first_name} ${agent.last_name}`,
          company: agent.company_name
        })));

      } catch (error) {
        console.error("Error fetching profiles:", error);
        toast({
          title: "Error",
          description: "Failed to load profiles data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      // Check if mapping already exists
      const { data: existingMapping, error: checkError } = await supabase
        .from("agent_patient_mapping")
        .select("id")
        .eq("agent_id", data.agent_id)
        .eq("patient_id", data.patient_id)
        .single();

      if (checkError && checkError.code !== "PGRST116") {
        throw checkError;
      }

      if (existingMapping) {
        toast({
          title: "Mapping already exists",
          description: "This agent is already mapped to this patient",
          variant: "default",
        });
        setLoading(false);
        return;
      }

      // Create new mapping
      const { error } = await supabase
        .from("agent_patient_mapping")
        .insert({
          agent_id: data.agent_id,
          patient_id: data.patient_id,
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Agent-patient mapping created successfully",
      });

      // Reset the form
      form.reset();
      
      // Call the callback if provided
      if (onMappingCreated) {
        onMappingCreated();
      }

    } catch (error) {
      console.error("Error creating mapping:", error);
      toast({
        title: "Error",
        description: "Failed to create agent-patient mapping",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Map Insurance Agent to Patient</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="agent_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Insurance Agent</FormLabel>
                  <FormControl>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={loading}
                      {...field}
                    >
                      <option value="">Select an agent</option>
                      {agents.map((agent) => (
                        <option key={agent.id} value={agent.id}>
                          {agent.name} {agent.company ? `(${agent.company})` : ''}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="patient_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patient</FormLabel>
                  <FormControl>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={loading}
                      {...field}
                    >
                      <option value="">Select a patient</option>
                      {patients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                          {patient.name}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Creating..." : "Create Mapping"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
