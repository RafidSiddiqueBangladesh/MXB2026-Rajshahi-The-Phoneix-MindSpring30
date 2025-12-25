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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      clients: {
        Row: {
          admin_id: string
          client_name: string
          client_name_bn: string | null
          company: string | null
          company_bn: string | null
          created_at: string
          email: string | null
          id: string
          last_activity: string | null
          phone: string | null
          status: string | null
          total_products: number | null
          total_revenue: number | null
          updated_at: string
        }
        Insert: {
          admin_id: string
          client_name: string
          client_name_bn?: string | null
          company?: string | null
          company_bn?: string | null
          created_at?: string
          email?: string | null
          id?: string
          last_activity?: string | null
          phone?: string | null
          status?: string | null
          total_products?: number | null
          total_revenue?: number | null
          updated_at?: string
        }
        Update: {
          admin_id?: string
          client_name?: string
          client_name_bn?: string | null
          company?: string | null
          company_bn?: string | null
          created_at?: string
          email?: string | null
          id?: string
          last_activity?: string | null
          phone?: string | null
          status?: string | null
          total_products?: number | null
          total_revenue?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      competitors: {
        Row: {
          created_at: string
          engagement_rate: number | null
          facebook_url: string | null
          followers: number | null
          id: string
          last_checked: string | null
          name: string
          sentiment_score: number | null
          user_id: string
          website_url: string | null
          youtube_url: string | null
        }
        Insert: {
          created_at?: string
          engagement_rate?: number | null
          facebook_url?: string | null
          followers?: number | null
          id?: string
          last_checked?: string | null
          name: string
          sentiment_score?: number | null
          user_id: string
          website_url?: string | null
          youtube_url?: string | null
        }
        Update: {
          created_at?: string
          engagement_rate?: number | null
          facebook_url?: string | null
          followers?: number | null
          id?: string
          last_checked?: string | null
          name?: string
          sentiment_score?: number | null
          user_id?: string
          website_url?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      data_uploads: {
        Row: {
          created_at: string
          data: Json | null
          file_name: string | null
          id: string
          records_count: number | null
          status: string | null
          upload_type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          data?: Json | null
          file_name?: string | null
          id?: string
          records_count?: number | null
          status?: string | null
          upload_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          file_name?: string | null
          id?: string
          records_count?: number | null
          status?: string | null
          upload_type?: string
          user_id?: string
        }
        Relationships: []
      }
      local_markets: {
        Row: {
          created_at: string
          description: string | null
          description_bn: string | null
          growth_rate: number | null
          id: string
          key_players: string[] | null
          market_data_id: string | null
          market_name: string
          market_name_bn: string | null
          market_share: Json | null
          market_size: number | null
          market_type: string
          trends: string[] | null
          trends_bn: string[] | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          growth_rate?: number | null
          id?: string
          key_players?: string[] | null
          market_data_id?: string | null
          market_name: string
          market_name_bn?: string | null
          market_share?: Json | null
          market_size?: number | null
          market_type: string
          trends?: string[] | null
          trends_bn?: string[] | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_bn?: string | null
          growth_rate?: number | null
          id?: string
          key_players?: string[] | null
          market_data_id?: string | null
          market_name?: string
          market_name_bn?: string | null
          market_share?: Json | null
          market_size?: number | null
          market_type?: string
          trends?: string[] | null
          trends_bn?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "local_markets_market_data_id_fkey"
            columns: ["market_data_id"]
            isOneToOne: false
            referencedRelation: "market_data"
            referencedColumns: ["id"]
          },
        ]
      }
      market_data: {
        Row: {
          country: string | null
          country_bn: string | null
          created_at: string
          development_index: number | null
          district: string
          district_bn: string | null
          famous_products: string[] | null
          gdp_projection: number | null
          id: string
          market_size: number | null
          parent_location_id: string | null
          population: number | null
          region: string | null
          region_type: string | null
          updated_at: string
        }
        Insert: {
          country?: string | null
          country_bn?: string | null
          created_at?: string
          development_index?: number | null
          district: string
          district_bn?: string | null
          famous_products?: string[] | null
          gdp_projection?: number | null
          id?: string
          market_size?: number | null
          parent_location_id?: string | null
          population?: number | null
          region?: string | null
          region_type?: string | null
          updated_at?: string
        }
        Update: {
          country?: string | null
          country_bn?: string | null
          created_at?: string
          development_index?: number | null
          district?: string
          district_bn?: string | null
          famous_products?: string[] | null
          gdp_projection?: number | null
          id?: string
          market_size?: number | null
          parent_location_id?: string | null
          population?: number | null
          region?: string | null
          region_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "market_data_parent_location_id_fkey"
            columns: ["parent_location_id"]
            isOneToOne: false
            referencedRelation: "market_data"
            referencedColumns: ["id"]
          },
        ]
      }
      price_elasticity: {
        Row: {
          city: string
          city_bn: string | null
          created_at: string
          date: string
          demand_change_percent: number | null
          elasticity_value: number
          id: string
          notes: string | null
          price_change_percent: number | null
          product_category: string
          product_category_bn: string | null
          updated_at: string
        }
        Insert: {
          city: string
          city_bn?: string | null
          created_at?: string
          date: string
          demand_change_percent?: number | null
          elasticity_value: number
          id?: string
          notes?: string | null
          price_change_percent?: number | null
          product_category: string
          product_category_bn?: string | null
          updated_at?: string
        }
        Update: {
          city?: string
          city_bn?: string | null
          created_at?: string
          date?: string
          demand_change_percent?: number | null
          elasticity_value?: number
          id?: string
          notes?: string | null
          price_change_percent?: number | null
          product_category?: string
          product_category_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string | null
          cost: number | null
          created_at: string
          id: string
          image_url: string | null
          name: string
          name_bn: string | null
          platform: string | null
          price: number
          sku: string | null
          source: string | null
          status: string | null
          stock: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          cost?: number | null
          created_at?: string
          id?: string
          image_url?: string | null
          name: string
          name_bn?: string | null
          platform?: string | null
          price: number
          sku?: string | null
          source?: string | null
          status?: string | null
          stock?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          cost?: number | null
          created_at?: string
          id?: string
          image_url?: string | null
          name?: string
          name_bn?: string | null
          platform?: string | null
          price?: number
          sku?: string | null
          source?: string | null
          status?: string | null
          stock?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_name: string | null
          company_name_bn: string | null
          created_at: string
          email: string | null
          full_name: string | null
          full_name_bn: string | null
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          company_name?: string | null
          company_name_bn?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          full_name_bn?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          company_name?: string | null
          company_name_bn?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          full_name_bn?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sales_data: {
        Row: {
          created_at: string
          id: string
          product_id: string | null
          quantity: number
          sale_date: string | null
          total_amount: number
          unit_price: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id?: string | null
          quantity?: number
          sale_date?: string | null
          total_amount: number
          unit_price: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string | null
          quantity?: number
          sale_date?: string | null
          total_amount?: number
          unit_price?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_data_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      scraped_data: {
        Row: {
          created_at: string
          currency: string | null
          id: string
          image_url: string | null
          platform: string
          price: number | null
          product_name: string | null
          product_name_bn: string | null
          product_url: string | null
          rating: number | null
          reviews_count: number | null
          scraped_at: string
          search_query: string | null
          seller_name: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          currency?: string | null
          id?: string
          image_url?: string | null
          platform: string
          price?: number | null
          product_name?: string | null
          product_name_bn?: string | null
          product_url?: string | null
          rating?: number | null
          reviews_count?: number | null
          scraped_at?: string
          search_query?: string | null
          seller_name?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          id?: string
          image_url?: string | null
          platform?: string
          price?: number | null
          product_name?: string | null
          product_name_bn?: string | null
          product_url?: string | null
          rating?: number | null
          reviews_count?: number | null
          scraped_at?: string
          search_query?: string | null
          seller_name?: string | null
          user_id?: string
        }
        Relationships: []
      }
      trend_sources: {
        Row: {
          author: string | null
          author_bn: string | null
          created_at: string
          description: string | null
          description_bn: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          publication: string | null
          publication_bn: string | null
          published_at: string | null
          relevance_score: number | null
          source_type: string
          source_url: string | null
          tags: string[] | null
          title: string
          title_bn: string | null
          updated_at: string
        }
        Insert: {
          author?: string | null
          author_bn?: string | null
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          publication?: string | null
          publication_bn?: string | null
          published_at?: string | null
          relevance_score?: number | null
          source_type: string
          source_url?: string | null
          tags?: string[] | null
          title: string
          title_bn?: string | null
          updated_at?: string
        }
        Update: {
          author?: string | null
          author_bn?: string | null
          created_at?: string
          description?: string | null
          description_bn?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          publication?: string | null
          publication_bn?: string | null
          published_at?: string | null
          relevance_score?: number | null
          source_type?: string
          source_url?: string | null
          tags?: string[] | null
          title?: string
          title_bn?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_api_keys: {
        Row: {
          api_key: string
          created_at: string
          id: string
          is_connected: boolean | null
          last_verified_at: string | null
          platform: string
          updated_at: string
          user_id: string
        }
        Insert: {
          api_key: string
          created_at?: string
          id?: string
          is_connected?: boolean | null
          last_verified_at?: string | null
          platform: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key?: string
          created_at?: string
          id?: string
          is_connected?: boolean | null
          last_verified_at?: string | null
          platform?: string
          updated_at?: string
          user_id?: string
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
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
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
      is_admin: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "root_admin" | "admin" | "user"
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
  public: {
    Enums: {
      app_role: ["root_admin", "admin", "user"],
    },
  },
} as const
