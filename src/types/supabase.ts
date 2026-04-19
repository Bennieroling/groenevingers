export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      batch_logs: {
        Row: {
          batch_id: string
          checklist_completed: boolean
          created_at: string
          germination_seen: boolean
          id: string
          issue_type: Database["public"]["Enums"]["issue_type"]
          log_date: string
          observation: string | null
          transplant_done: boolean
          updated_at: string
        }
        Insert: {
          batch_id: string
          checklist_completed?: boolean
          created_at?: string
          germination_seen?: boolean
          id?: string
          issue_type?: Database["public"]["Enums"]["issue_type"]
          log_date: string
          observation?: string | null
          transplant_done?: boolean
          updated_at?: string
        }
        Update: {
          batch_id?: string
          checklist_completed?: boolean
          created_at?: string
          germination_seen?: boolean
          id?: string
          issue_type?: Database["public"]["Enums"]["issue_type"]
          log_date?: string
          observation?: string | null
          transplant_done?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "batch_logs_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "planting_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      batch_task_completions: {
        Row: {
          batch_id: string
          completed_at: string
          created_at: string
          id: string
          log_date: string
          task_index: number
          task_key: string
          task_label: string
        }
        Insert: {
          batch_id: string
          completed_at?: string
          created_at?: string
          id?: string
          log_date: string
          task_index: number
          task_key: string
          task_label: string
        }
        Update: {
          batch_id?: string
          completed_at?: string
          created_at?: string
          id?: string
          log_date?: string
          task_index?: number
          task_key?: string
          task_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "batch_task_completions_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "planting_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      planting_batches: {
        Row: {
          completed_at: string | null
          container_count: number
          created_at: string
          failed_at: string | null
          germination_started_at: string | null
          id: string
          notes: string | null
          planted_on: string
          seed_type_id: string
          seeds_per_container: number
          status: Database["public"]["Enums"]["batch_status"]
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          container_count: number
          created_at?: string
          failed_at?: string | null
          germination_started_at?: string | null
          id?: string
          notes?: string | null
          planted_on: string
          seed_type_id: string
          seeds_per_container: number
          status?: Database["public"]["Enums"]["batch_status"]
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          container_count?: number
          created_at?: string
          failed_at?: string | null
          germination_started_at?: string | null
          id?: string
          notes?: string | null
          planted_on?: string
          seed_type_id?: string
          seeds_per_container?: number
          status?: Database["public"]["Enums"]["batch_status"]
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planting_batches_seed_type_id_fkey"
            columns: ["seed_type_id"]
            isOneToOne: false
            referencedRelation: "seed_types"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          preferred_language: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_name?: string
          id: string
          preferred_language?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          preferred_language?: string
          updated_at?: string
        }
        Relationships: []
      }
      seed_guides: {
        Row: {
          created_at: string
          germination: string
          id: string
          light: string
          locale: string
          mistakes: string
          overview: string
          seed_type_id: string
          sowing: string
          temperature: string
          transplanting: string
          troubleshooting: string
          updated_at: string
          watering: string
        }
        Insert: {
          created_at?: string
          germination: string
          id?: string
          light: string
          locale: string
          mistakes: string
          overview: string
          seed_type_id: string
          sowing: string
          temperature: string
          transplanting: string
          troubleshooting: string
          updated_at?: string
          watering: string
        }
        Update: {
          created_at?: string
          germination?: string
          id?: string
          light?: string
          locale?: string
          mistakes?: string
          overview?: string
          seed_type_id?: string
          sowing?: string
          temperature?: string
          transplanting?: string
          troubleshooting?: string
          updated_at?: string
          watering?: string
        }
        Relationships: [
          {
            foreignKeyName: "seed_guides_seed_type_id_fkey"
            columns: ["seed_type_id"]
            isOneToOne: false
            referencedRelation: "seed_types"
            referencedColumns: ["id"]
          },
        ]
      }
      seed_timeline_steps: {
        Row: {
          checklist_items: Json
          created_at: string
          day_end: number | null
          day_start: number
          description: string
          id: string
          locale: string
          seed_type_id: string
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          checklist_items?: Json
          created_at?: string
          day_end?: number | null
          day_start: number
          description: string
          id?: string
          locale: string
          seed_type_id: string
          sort_order: number
          title: string
          updated_at?: string
        }
        Update: {
          checklist_items?: Json
          created_at?: string
          day_end?: number | null
          day_start?: number
          description?: string
          id?: string
          locale?: string
          seed_type_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "seed_timeline_steps_seed_type_id_fkey"
            columns: ["seed_type_id"]
            isOneToOne: false
            referencedRelation: "seed_types"
            referencedColumns: ["id"]
          },
        ]
      }
      seed_types: {
        Row: {
          created_at: string
          difficulty: Database["public"]["Enums"]["seed_difficulty"]
          germination_days_max: number | null
          germination_days_min: number | null
          id: string
          ideal_temp_c_max: number | null
          ideal_temp_c_min: number | null
          is_active: boolean
          light_summary: string | null
          name_en: string
          name_es: string
          slug: string
          sort_order: number
          updated_at: string
          watering_summary: string | null
        }
        Insert: {
          created_at?: string
          difficulty: Database["public"]["Enums"]["seed_difficulty"]
          germination_days_max?: number | null
          germination_days_min?: number | null
          id?: string
          ideal_temp_c_max?: number | null
          ideal_temp_c_min?: number | null
          is_active?: boolean
          light_summary?: string | null
          name_en: string
          name_es: string
          slug: string
          sort_order: number
          updated_at?: string
          watering_summary?: string | null
        }
        Update: {
          created_at?: string
          difficulty?: Database["public"]["Enums"]["seed_difficulty"]
          germination_days_max?: number | null
          germination_days_min?: number | null
          id?: string
          ideal_temp_c_max?: number | null
          ideal_temp_c_min?: number | null
          is_active?: boolean
          light_summary?: string | null
          name_en?: string
          name_es?: string
          slug?: string
          sort_order?: number
          updated_at?: string
          watering_summary?: string | null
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
      batch_status: "active" | "completed" | "failed"
      issue_type:
        | "none"
        | "nothing_grows"
        | "mold_on_soil"
        | "weak_seedlings"
        | "yellow_leaves"
        | "bad_smell_rot"
        | "too_wet"
        | "too_dry"
        | "transplant_timing"
      seed_difficulty: "easy" | "moderate" | "challenging"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      batch_status: ["active", "completed", "failed"],
      issue_type: [
        "none",
        "nothing_grows",
        "mold_on_soil",
        "weak_seedlings",
        "yellow_leaves",
        "bad_smell_rot",
        "too_wet",
        "too_dry",
        "transplant_timing",
      ],
      seed_difficulty: ["easy", "moderate", "challenging"],
    },
  },
} as const

