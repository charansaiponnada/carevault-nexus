
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";

export interface Doctor {
  id: string;
  first_name: string;
  last_name: string;
  specialization: string;
  insurance_accepted: string[];
  rating: number;
  available_for_video: boolean;
  available_in_person: boolean;
}

export const DoctorSearch = ({ onResultsFound }: { onResultsFound: (doctors: Doctor[]) => void }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    try {
      // Natural language search logic
      // This would be more sophisticated in production with real NLP
      const keywords = searchQuery.toLowerCase().split(" ");
      
      // Search for specializations
      const { data: doctors, error } = await supabase
        .from('doctors')
        .select(`
          id, 
          first_name, 
          last_name, 
          specialization, 
          insurance_accepted,
          rating,
          available_for_video,
          available_in_person
        `)
        .or(
          keywords.map(keyword => 
            `specialization.ilike.%${keyword}%,insurance_accepted.cs.{${keyword}}`
          ).join(',')
        );
      
      if (error) throw error;
      
      if (doctors.length === 0) {
        toast({
          title: "No doctors found",
          description: "Try different search terms or browse all available doctors",
          variant: "destructive"
        });
      } else {
        onResultsFound(doctors);
        toast({
          title: "Search results found",
          description: `Found ${doctors.length} matching doctors`,
        });
      }
    } catch (error: any) {
      console.error("Search error:", error);
      toast({
        title: "Search failed",
        description: error.message || "Failed to search for doctors",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full space-y-2">
      <div className="flex w-full items-center space-x-2">
        <Input
          type="text"
          placeholder="Search by specialization (e.g., 'cardiologist'), insurance provider, or symptoms..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" disabled={isSearching}>
          <Search className="mr-2 h-4 w-4" />
          {isSearching ? "Searching..." : "Search"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">Try searching for: "cardiologist", "heart specialist", "Blue Cross", etc.</p>
    </form>
  );
};
