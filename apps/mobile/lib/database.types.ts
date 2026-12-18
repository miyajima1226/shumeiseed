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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: number
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: never
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: never
          metadata?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          author_id: string
          created_at: string
          ends_at: string | null
          external_url: string | null
          id: string
          kind: Database["public"]["Enums"]["event_kind"]
          location_name: string | null
          review_status: Database["public"]["Enums"]["review_status"]
          reviewed_at: string | null
          reviewer_id: string | null
          starts_at: string | null
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          created_at?: string
          ends_at?: string | null
          external_url?: string | null
          id?: string
          kind: Database["public"]["Enums"]["event_kind"]
          location_name?: string | null
          review_status?: Database["public"]["Enums"]["review_status"]
          reviewed_at?: string | null
          reviewer_id?: string | null
          starts_at?: string | null
          summary?: string
          title: string
        }
        Update: {
          author_id?: string
          created_at?: string
          ends_at?: string | null
          external_url?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["event_kind"]
          location_name?: string | null
          review_status?: Database["public"]["Enums"]["review_status"]
          reviewed_at?: string | null
          reviewer_id?: string | null
          starts_at?: string | null
          summary?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      farmer_applications: {
        Row: {
          created_at: string
          description: string
          farm_name: string
          id: string
          reviewed_at: string | null
          reviewer_id: string | null
          status: Database["public"]["Enums"]["review_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          farm_name: string
          id?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          farm_name?: string
          id?: string
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "farmer_applications_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "farmer_applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      farming_method_codes: {
        Row: {
          code: string
          is_active: boolean
          label: string
        }
        ComputedFields: never
        Insert: {
          code: string
          is_active?: boolean
          label: string
        }
        Update: {
          code?: string
          is_active?: boolean
          label?: string
        }
        Relationships: []
      }
      follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "follows_follower_id_fkey"
            columns: ["follower_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follows_following_id_fkey"
            columns: ["following_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_post_images: {
        Row: {
          id: string
          post_id: string
          sort_order: number
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          post_id: string
          sort_order: number
          storage_path: string
        }
        Update: {
          id?: string
          post_id?: string
          sort_order?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_post_images_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "growth_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_posts: {
        Row: {
          author_id: string
          body: string
          created_at: string
          deleted_at: string | null
          id: string
          is_deleted: boolean
          seed_id: string
          status: Database["public"]["Enums"]["seed_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_deleted?: boolean
          seed_id: string
          status: Database["public"]["Enums"]["seed_status"]
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          is_deleted?: boolean
          seed_id?: string
          status?: Database["public"]["Enums"]["seed_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_posts_seed_id_fkey"
            columns: ["seed_id"]
            isOneToOne: false
            referencedRelation: "seeds"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          dedupe_key: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          kind: string
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          dedupe_key?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          kind: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          dedupe_key?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          kind?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "growth_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      private_profiles: {
        Row: {
          created_at: string
          full_address: string
          legal_name: string
          phone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_address?: string
          legal_name?: string
          phone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_address?: string
          legal_name?: string
          phone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "private_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string
          created_at: string
          display_name: string
          id: string
          public_region: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string
          created_at?: string
          display_name?: string
          id: string
          public_region?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string
          created_at?: string
          display_name?: string
          id?: string
          public_region?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      public_locations: {
        Row: {
          address: string
          contact_text: string
          created_at: string
          description: string
          id: string
          is_published: boolean
          latitude: number | null
          location_type: string
          longitude: number | null
          name: string
          opening_hours: string
          owner_user_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          contact_text?: string
          created_at?: string
          description?: string
          id?: string
          is_published?: boolean
          latitude?: number | null
          location_type: string
          longitude?: number | null
          name: string
          opening_hours?: string
          owner_user_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          contact_text?: string
          created_at?: string
          description?: string
          id?: string
          is_published?: boolean
          latitude?: number | null
          location_type?: string
          longitude?: number | null
          name?: string
          opening_hours?: string
          owner_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "public_locations_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      region_codes: {
        Row: {
          code: string
          country_code: string
          country_name: string
          is_active: boolean
          region_name: string
        }
        ComputedFields: never
        Insert: {
          code: string
          country_code: string
          country_name: string
          is_active?: boolean
          region_name: string
        }
        Update: {
          code?: string
          country_code?: string
          country_name?: string
          is_active?: boolean
          region_name?: string
        }
        Relationships: []
      }
      seed_holdings: {
        Row: {
          acquired_at: string
          seed_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          seed_id: string
          user_id: string
        }
        Update: {
          acquired_at?: string
          seed_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seed_holdings_seed_id_fkey"
            columns: ["seed_id"]
            isOneToOne: true
            referencedRelation: "seeds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seed_holdings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      seed_status_history: {
        Row: {
          created_at: string
          id: string
          seed_id: string
          status: Database["public"]["Enums"]["seed_status"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          seed_id: string
          status: Database["public"]["Enums"]["seed_status"]
        }
        Update: {
          created_at?: string
          id?: string
          seed_id?: string
          status?: Database["public"]["Enums"]["seed_status"]
        }
        Relationships: [
          {
            foreignKeyName: "seed_status_history_seed_id_fkey"
            columns: ["seed_id"]
            isOneToOne: false
            referencedRelation: "seeds"
            referencedColumns: ["id"]
          },
        ]
      }
      seed_transfer_codes: {
        Row: {
          cancelled_at: string | null
          code_hash: string
          created_at: string
          expires_at: string
          from_user_id: string
          id: string
          seed_id: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          code_hash: string
          created_at?: string
          expires_at: string
          from_user_id: string
          id?: string
          seed_id: string
          used_at?: string | null
        }
        Update: {
          cancelled_at?: string | null
          code_hash?: string
          created_at?: string
          expires_at?: string
          from_user_id?: string
          id?: string
          seed_id?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seed_transfer_codes_from_user_id_fkey"
            columns: ["from_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seed_transfer_codes_seed_id_fkey"
            columns: ["seed_id"]
            isOneToOne: false
            referencedRelation: "seeds"
            referencedColumns: ["id"]
          },
        ]
      }
      seed_transfer_footprints: {
        Row: {
          created_at: string
          from_region: string
          id: string
          seed_id: string
          to_region: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_region?: string
          id?: string
          seed_id: string
          to_region?: string
        }
        Update: {
          created_at?: string
          from_region?: string
          id?: string
          seed_id?: string
          to_region?: string
        }
        Relationships: [
          {
            foreignKeyName: "seed_transfer_footprints_seed_id_fkey"
            columns: ["seed_id"]
            isOneToOne: false
            referencedRelation: "seeds"
            referencedColumns: ["id"]
          },
        ]
      }
      seed_transfers: {
        Row: {
          created_at: string
          from_user_id: string
          id: string
          seed_id: string
          to_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_user_id: string
          id?: string
          seed_id: string
          to_user_id: string
        }
        Update: {
          created_at?: string
          from_user_id?: string
          id?: string
          seed_id?: string
          to_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "seed_transfers_from_user_id_fkey"
            columns: ["from_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seed_transfers_seed_id_fkey"
            columns: ["seed_id"]
            isOneToOne: false
            referencedRelation: "seeds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seed_transfers_to_user_id_fkey"
            columns: ["to_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      seeds: {
        Row: {
          batch_serial: string
          best_before: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          crop_name: string
          cultivation_notes: string
          current_status: Database["public"]["Enums"]["seed_status"]
          description: string
          farming_method_code: string
          harvest_month: string
          id: string
          issuer_user_id: string
          last_growth_report_at: string | null
          native_local_tag: boolean
          notes: string
          photo_url: string | null
          recommended_sowing_season: string
          record_status: Database["public"]["Enums"]["seed_record_status"]
          region_code: string
          seed_code: string
          seed_name: string
          taxonomy_code: string
          updated_at: string
          variety_code: string
          variety_name: string
        }
        ComputedFields: never
        Insert: {
          batch_serial: string
          best_before?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          crop_name: string
          cultivation_notes?: string
          current_status?: Database["public"]["Enums"]["seed_status"]
          description?: string
          farming_method_code: string
          harvest_month: string
          id?: string
          issuer_user_id: string
          last_growth_report_at?: string | null
          native_local_tag?: boolean
          notes?: string
          photo_url?: string | null
          recommended_sowing_season?: string
          record_status?: Database["public"]["Enums"]["seed_record_status"]
          region_code: string
          seed_code: string
          seed_name: string
          taxonomy_code: string
          updated_at?: string
          variety_code: string
          variety_name: string
        }
        Update: {
          batch_serial?: string
          best_before?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          crop_name?: string
          cultivation_notes?: string
          current_status?: Database["public"]["Enums"]["seed_status"]
          description?: string
          farming_method_code?: string
          harvest_month?: string
          id?: string
          issuer_user_id?: string
          last_growth_report_at?: string | null
          native_local_tag?: boolean
          notes?: string
          photo_url?: string | null
          recommended_sowing_season?: string
          record_status?: Database["public"]["Enums"]["seed_record_status"]
          region_code?: string
          seed_code?: string
          seed_name?: string
          taxonomy_code?: string
          updated_at?: string
          variety_code?: string
          variety_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "seeds_cancelled_by_fkey"
            columns: ["cancelled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seeds_farming_method_code_fkey"
            columns: ["farming_method_code"]
            isOneToOne: false
            referencedRelation: "farming_method_codes"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "seeds_issuer_user_id_fkey"
            columns: ["issuer_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seeds_region_code_fkey"
            columns: ["region_code"]
            isOneToOne: false
            referencedRelation: "region_codes"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "seeds_taxonomy_code_fkey"
            columns: ["taxonomy_code"]
            isOneToOne: false
            referencedRelation: "taxonomy_codes"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "seeds_variety_code_fkey"
            columns: ["variety_code"]
            isOneToOne: false
            referencedRelation: "variety_codes"
            referencedColumns: ["code"]
          },
        ]
      }
      taxonomy_codes: {
        Row: {
          code: string
          is_active: boolean
          label_en: string | null
          label_ja: string | null
          label_zh: string
        }
        ComputedFields: never
        Insert: {
          code: string
          is_active?: boolean
          label_en?: string | null
          label_ja?: string | null
          label_zh: string
        }
        Update: {
          code?: string
          is_active?: boolean
          label_en?: string | null
          label_ja?: string | null
          label_zh?: string
        }
        Relationships: []
      }
      variety_codes: {
        Row: {
          code: string
          crop_name: string
          is_active: boolean
          taxonomy_code: string
          variety_name: string
        }
        ComputedFields: never
        Insert: {
          code: string
          crop_name: string
          is_active?: boolean
          taxonomy_code: string
          variety_name: string
        }
        Update: {
          code?: string
          crop_name?: string
          is_active?: boolean
          taxonomy_code?: string
          variety_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "variety_codes_taxonomy_code_fkey"
            columns: ["taxonomy_code"]
            isOneToOne: false
            referencedRelation: "taxonomy_codes"
            referencedColumns: ["code"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_seed_transfer: {
        Args: { p_code: string }
        Returns: {
          batch_serial: string
          best_before: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          crop_name: string
          cultivation_notes: string
          current_status: Database["public"]["Enums"]["seed_status"]
          description: string
          farming_method_code: string
          harvest_month: string
          id: string
          issuer_user_id: string
          last_growth_report_at: string | null
          native_local_tag: boolean
          notes: string
          photo_url: string | null
          recommended_sowing_season: string
          record_status: Database["public"]["Enums"]["seed_record_status"]
          region_code: string
          seed_code: string
          seed_name: string
          taxonomy_code: string
          updated_at: string
          variety_code: string
          variety_name: string
        }
        SetofOptions: {
          from: "*"
          to: "seeds"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      cancel_seed: { Args: { p_seed_id: string }; Returns: undefined }
      create_growth_post: {
        Args: {
          p_body: string
          p_image_paths: string[]
          p_seed_id: string
          p_status: Database["public"]["Enums"]["seed_status"]
          p_title: string
        }
        Returns: {
          author_id: string
          body: string
          created_at: string
          deleted_at: string | null
          id: string
          is_deleted: boolean
          seed_id: string
          status: Database["public"]["Enums"]["seed_status"]
          title: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "growth_posts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_seed_transfer_code: {
        Args: { p_seed_id: string; p_valid_minutes?: number }
        Returns: {
          code: string
          expires_at: string
        }[]
      }
      issue_seed: {
        Args: {
          p_best_before?: string
          p_crop_name: string
          p_cultivation_notes?: string
          p_description?: string
          p_farming_method_code: string
          p_harvest_month: string
          p_native_local_tag?: boolean
          p_notes?: string
          p_recommended_sowing_season?: string
          p_region_code: string
          p_seed_name: string
          p_taxonomy_code: string
          p_variety_code: string
          p_variety_name: string
        }
        Returns: {
          batch_serial: string
          best_before: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          crop_name: string
          cultivation_notes: string
          current_status: Database["public"]["Enums"]["seed_status"]
          description: string
          farming_method_code: string
          harvest_month: string
          id: string
          issuer_user_id: string
          last_growth_report_at: string | null
          native_local_tag: boolean
          notes: string
          photo_url: string | null
          recommended_sowing_season: string
          record_status: Database["public"]["Enums"]["seed_record_status"]
          region_code: string
          seed_code: string
          seed_name: string
          taxonomy_code: string
          updated_at: string
          variety_code: string
          variety_name: string
        }
        SetofOptions: {
          from: "*"
          to: "seeds"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_farmer_application: {
        Args: { p_application_id: string; p_approve: boolean }
        Returns: undefined
      }
      set_seed_photo: {
        Args: { p_path: string; p_seed_id: string }
        Returns: undefined
      }
      soft_delete_growth_post: {
        Args: { p_post_id: string }
        Returns: undefined
      }
    }
    Enums: {
      event_kind: "event" | "announcement" | "news"
      review_status: "pending" | "approved" | "rejected"
      seed_record_status: "active" | "cancelled"
      seed_status:
        | "unplanted"
        | "sown"
        | "germinated"
        | "growing"
        | "flowering_fruiting"
        | "harvested"
        | "failed"
        | "tracking_ended"
      user_role: "user" | "farmer" | "admin"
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
      event_kind: ["event", "announcement", "news"],
      review_status: ["pending", "approved", "rejected"],
      seed_record_status: ["active", "cancelled"],
      seed_status: [
        "unplanted",
        "sown",
        "germinated",
        "growing",
        "flowering_fruiting",
        "harvested",
        "failed",
        "tracking_ended",
      ],
      user_role: ["user", "farmer", "admin"],
    },
  },
} as const
