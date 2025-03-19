
import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { AgentPatientMappingForm } from "./AgentPatientMappingForm";

type Mapping = {
  id: string;
  agent_id: string;
  patient_id: string;
  agent_name: string;
  patient_name: string;
  company_name?: string | null;
};

export function AgentPatientMappings() {
  const [mappings, setMappings] = useState<Mapping[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchMappings = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("agent_patient_mapping")
        .select(`
          id,
          agent_id,
          patient_id,
          agents:profiles!agent_patient_mapping_agent_id_fkey(first_name, last_name, company_name),
          patients:profiles!agent_patient_mapping_patient_id_fkey(first_name, last_name)
        `);

      if (error) throw error;

      const formattedMappings = data.map((item) => ({
        id: item.id,
        agent_id: item.agent_id,
        patient_id: item.patient_id,
        agent_name: `${item.agents.first_name} ${item.agents.last_name}`,
        patient_name: `${item.patients.first_name} ${item.patients.last_name}`,
        company_name: item.agents.company_name,
      }));

      setMappings(formattedMappings);
    } catch (error) {
      console.error("Error fetching mappings:", error);
      toast({
        title: "Error",
        description: "Failed to load agent-patient mappings",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMappings();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from("agent_patient_mapping")
        .delete()
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Mapping deleted successfully",
      });

      // Update the list
      setMappings(mappings.filter((mapping) => mapping.id !== id));
    } catch (error) {
      console.error("Error deleting mapping:", error);
      toast({
        title: "Error",
        description: "Failed to delete mapping",
        variant: "destructive",
      });
    }
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (!showForm) {
      // When showing the form, we want to refresh the mappings data
      // in case another user has added a mapping
      fetchMappings();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Agent-Patient Mappings</h2>
        <Button onClick={toggleForm}>
          {showForm ? "Hide Form" : "Add New Mapping"}
        </Button>
      </div>

      {showForm && (
        <div className="mb-8">
          <AgentPatientMappingForm />
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Current Mappings</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Loading mappings...</div>
          ) : mappings.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No mappings found. Create a new mapping using the form above.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Insurance Agent</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mappings.map((mapping) => (
                  <TableRow key={mapping.id}>
                    <TableCell>{mapping.agent_name}</TableCell>
                    <TableCell>{mapping.company_name || "N/A"}</TableCell>
                    <TableCell>{mapping.patient_name}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(mapping.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
