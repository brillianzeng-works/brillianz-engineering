export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          published: boolean
          question: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          published?: boolean
          question: string
          sort?: number
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          published?: boolean
          question?: string
          sort?: number
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string | null
          handled: boolean
          id: string
          message: string
          name: string
          notes: string | null
          phone: string | null
          service: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          handled?: boolean
          id?: string
          message: string
          name: string
          notes?: string | null
          phone?: string | null
          service?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          handled?: boolean
          id?: string
          message?: string
          name?: string
          notes?: string | null
          phone?: string | null
          service?: string | null
          status?: string
        }
        Relationships: []
      }
      media: {
        Row: {
          alt: string | null
          caption: string | null
          category: string
          created_at: string
          featured: boolean
          id: string
          kind: string
          landscape: boolean
          poster_url: string | null
          project_slug: string | null
          published: boolean
          service_slug: string | null
          sort: number
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          alt?: string | null
          caption?: string | null
          category?: string
          created_at?: string
          featured?: boolean
          id?: string
          kind?: string
          landscape?: boolean
          poster_url?: string | null
          project_slug?: string | null
          published?: boolean
          service_slug?: string | null
          sort?: number
          title?: string | null
          url: string
        }
        Update: {
          alt?: string | null
          caption?: string | null
          category?: string
          created_at?: string
          featured?: boolean
          id?: string
          kind?: string
          landscape?: boolean
          poster_url?: string | null
          project_slug?: string | null
          published?: boolean
          service_slug?: string | null
          sort?: number
          title?: string | null
          url?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          category: string
          client: string | null
          cover_url: string | null
          created_at: string
          description: string
          featured: boolean
          gallery: NonNullable<Json>
          id: string
          location: string | null
          published: boolean
          scope: NonNullable<Json>
          seo_description: string | null
          seo_title: string | null
          slug: string
          sort: number
          summary: string
          title: string
          updated_at: string
          video_poster_url: string | null
          video_url: string | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          client?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string
          featured?: boolean
          gallery?: NonNullable<Json>
          id?: string
          location?: string | null
          published?: boolean
          scope?: NonNullable<Json>
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sort?: number
          summary?: string
          title: string
          updated_at?: string
          video_poster_url?: string | null
          video_url?: string | null
          year?: string | null
        }
        Update: {
          category?: string
          client?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string
          featured?: boolean
          gallery?: NonNullable<Json>
          id?: string
          location?: string | null
          published?: boolean
          scope?: NonNullable<Json>
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sort?: number
          summary?: string
          title?: string
          updated_at?: string
          video_poster_url?: string | null
          video_url?: string | null
          year?: string | null
        }
        Relationships: []
      }
      services: {
        Row: {
          banner_url: string | null
          created_at: string
          description: string
          features: NonNullable<Json>
          icon: string
          id: string
          media_category: string | null
          process: NonNullable<Json>
          published: boolean
          seo_description: string | null
          seo_title: string | null
          slug: string
          sort: number
          summary: string
          tagline: string
          title: string
          updated_at: string
          video_poster_url: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          created_at?: string
          description?: string
          features?: NonNullable<Json>
          icon?: string
          id?: string
          media_category?: string | null
          process?: NonNullable<Json>
          published?: boolean
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sort?: number
          summary?: string
          tagline?: string
          title: string
          updated_at?: string
          video_poster_url?: string | null
          video_url?: string | null
        }
        Update: {
          banner_url?: string | null
          created_at?: string
          description?: string
          features?: NonNullable<Json>
          icon?: string
          id?: string
          media_category?: string | null
          process?: NonNullable<Json>
          published?: boolean
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sort?: number
          summary?: string
          tagline?: string
          title?: string
          updated_at?: string
          video_poster_url?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          created_at: string
          id: string
          name: string
          published: boolean
          quote: string
          rating: number
          role: string | null
          sort: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          published?: boolean
          quote: string
          rating?: number
          role?: string | null
          sort?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          published?: boolean
          quote?: string
          rating?: number
          role?: string | null
          sort?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "editor" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor", "user"],
    },
  },
} as const
