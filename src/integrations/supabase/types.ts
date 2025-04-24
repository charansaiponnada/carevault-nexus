export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      agent_patient_mapping: {
        Row: {
          agent_id: string
          created_at: string
          id: string
          patient_id: string
        }
        Insert: {
          agent_id: string
          created_at?: string
          id?: string
          patient_id: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          id?: string
          patient_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_patient_mapping_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_patient_mapping_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          appointment_type: string
          created_at: string
          doctor_id: string
          id: string
          patient_id: string
          reason: string
          status: string
        }
        Insert: {
          appointment_date: string
          appointment_time: string
          appointment_type: string
          created_at?: string
          doctor_id: string
          id?: string
          patient_id: string
          reason: string
          status?: string
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          appointment_type?: string
          created_at?: string
          doctor_id?: string
          id?: string
          patient_id?: string
          reason?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          available_for_video: boolean
          available_in_person: boolean
          first_name: string
          id: string
          insurance_accepted: string[]
          last_name: string
          rating: number
          specialization: string
        }
        Insert: {
          available_for_video?: boolean
          available_in_person?: boolean
          first_name: string
          id?: string
          insurance_accepted?: string[]
          last_name: string
          rating?: number
          specialization: string
        }
        Update: {
          available_for_video?: boolean
          available_in_person?: boolean
          first_name?: string
          id?: string
          insurance_accepted?: string[]
          last_name?: string
          rating?: number
          specialization?: string
        }
        Relationships: []
      }
      insurance_applications: {
        Row: {
          agent_id: string | null
          coverage_amount: number
          created_at: string
          document_names: string[]
          document_paths: string[]
          has_prior_conditions: boolean
          id: string
          insurance_type: string
          medical_history: string | null
          occupation: string
          prior_conditions_details: string | null
          smoker: boolean
          status: string
          user_id: string
        }
        Insert: {
          agent_id?: string | null
          coverage_amount: number
          created_at?: string
          document_names?: string[]
          document_paths?: string[]
          has_prior_conditions?: boolean
          id?: string
          insurance_type: string
          medical_history?: string | null
          occupation: string
          prior_conditions_details?: string | null
          smoker?: boolean
          status?: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          coverage_amount?: number
          created_at?: string
          document_names?: string[]
          document_paths?: string[]
          has_prior_conditions?: boolean
          id?: string
          insurance_type?: string
          medical_history?: string | null
          occupation?: string
          prior_conditions_details?: string | null
          smoker?: boolean
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_applications_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_claims: {
        Row: {
          amount: number
          diagnosis: string
          id: string
          insurance_provider: string
          patient_id: string
          service_date: string
          status: string
          submission_date: string
        }
        Insert: {
          amount: number
          diagnosis: string
          id?: string
          insurance_provider: string
          patient_id: string
          service_date: string
          status?: string
          submission_date?: string
        }
        Update: {
          amount?: number
          diagnosis?: string
          id?: string
          insurance_provider?: string
          patient_id?: string
          service_date?: string
          status?: string
          submission_date?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          company_name: string | null
          email: string
          first_name: string
          id: string
          last_name: string
          role: string
        }
        Insert: {
          company_name?: string | null
          email: string
          first_name: string
          id: string
          last_name: string
          role: string
        }
        Update: {
          company_name?: string | null
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          role?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
