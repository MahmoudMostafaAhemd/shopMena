export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'creator' | 'brand' | 'admin'
export type PayoutMethod = 'fawry' | 'stc_pay' | 'payoneer' | 'bank_transfer'
export type ApplicationStatus = 'pending' | 'approved' | 'rejected'
export type ConversionStatus = 'pending' | 'confirmed' | 'rejected'
export type SectionType = 'shelves' | 'social' | 'custom'
export type PostType = 'instagram' | 'tiktok' | 'youtube' | 'manual'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          role: UserRole
          email: string
          full_name: string | null
          full_name_ar: string | null
          avatar_url: string | null
          locale: string
          country_code: string | null
          created_at: string
        }
        Insert: {
          id: string
          role: UserRole
          email: string
          full_name?: string | null
          full_name_ar?: string | null
          avatar_url?: string | null
          locale?: string
          country_code?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          role?: UserRole
          email?: string
          full_name?: string | null
          full_name_ar?: string | null
          avatar_url?: string | null
          locale?: string
          country_code?: string | null
          created_at?: string
        }
      }
      creator_profiles: {
        Row: {
          id: string
          user_id: string
          handle: string
          bio: string | null
          bio_ar: string | null
          cover_image_url: string | null
          niche: string[] | null
          storefront_theme: Json
          is_featured: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          handle: string
          bio?: string | null
          bio_ar?: string | null
          cover_image_url?: string | null
          niche?: string[] | null
          storefront_theme?: Json
          is_featured?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          handle?: string
          bio?: string | null
          bio_ar?: string | null
          cover_image_url?: string | null
          niche?: string[] | null
          storefront_theme?: Json
          is_featured?: boolean
          created_at?: string
        }
      }
      brand_profiles: {
        Row: {
          id: string
          user_id: string
          brand_name: string
          brand_name_ar: string | null
          logo_url: string | null
          website: string | null
          category: string | null
          country_code: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          brand_name: string
          brand_name_ar?: string | null
          logo_url?: string | null
          website?: string | null
          category?: string | null
          country_code?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          brand_name?: string
          brand_name_ar?: string | null
          logo_url?: string | null
          website?: string | null
          category?: string | null
          country_code?: string | null
          created_at?: string
        }
      }
      affiliate_programs: {
        Row: {
          id: string
          brand_id: string
          name: string
          name_ar: string | null
          description: string | null
          description_ar: string | null
          commission_rate: number
          cookie_days: number
          status: string
          approved_creators: string[] | null
          created_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          name: string
          name_ar?: string | null
          description?: string | null
          description_ar?: string | null
          commission_rate: number
          cookie_days?: number
          status?: string
          approved_creators?: string[] | null
          created_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          name?: string
          name_ar?: string | null
          description?: string | null
          description_ar?: string | null
          commission_rate?: number
          cookie_days?: number
          status?: string
          approved_creators?: string[] | null
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          program_id: string | null
          name: string
          name_ar: string | null
          image_url: string | null
          price: number | null
          currency: string
          original_url: string
          category: string | null
          created_at: string
        }
        Insert: {
          id?: string
          program_id?: string | null
          name: string
          name_ar?: string | null
          image_url?: string | null
          price?: number | null
          currency?: string
          original_url: string
          category?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          program_id?: string | null
          name?: string
          name_ar?: string | null
          image_url?: string | null
          price?: number | null
          currency?: string
          original_url?: string
          category?: string | null
          created_at?: string
        }
      }
      affiliate_links: {
        Row: {
          id: string
          creator_id: string
          product_id: string | null
          program_id: string | null
          link_code: string
          original_url: string
          geo_rules: Json
          title: string | null
          image_url: string | null
          clicks: number
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          product_id?: string | null
          program_id?: string | null
          link_code: string
          original_url: string
          geo_rules?: Json
          title?: string | null
          image_url?: string | null
          clicks?: number
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          product_id?: string | null
          program_id?: string | null
          link_code?: string
          original_url?: string
          geo_rules?: Json
          title?: string | null
          image_url?: string | null
          clicks?: number
          created_at?: string
        }
      }
      storefront_items: {
        Row: {
          id: string
          creator_id: string
          link_id: string
          collection: string | null
          display_order: number
          is_featured: boolean
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          link_id: string
          collection?: string | null
          display_order?: number
          is_featured?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          link_id?: string
          collection?: string | null
          display_order?: number
          is_featured?: boolean
          created_at?: string
        }
      }
      storefront_sections: {
        Row: {
          id: string
          creator_id: string
          name: string
          type: SectionType
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          name: string
          type?: SectionType
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          name?: string
          type?: SectionType
          display_order?: number
          created_at?: string
        }
      }
      shelves: {
        Row: {
          id: string
          creator_id: string
          section_id: string
          name: string
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          section_id: string
          name: string
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          section_id?: string
          name?: string
          display_order?: number
          created_at?: string
        }
      }
      shelf_items: {
        Row: {
          id: string
          shelf_id: string
          link_id: string
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          shelf_id: string
          link_id: string
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          shelf_id?: string
          link_id?: string
          display_order?: number
          created_at?: string
        }
      }
      posts: {
        Row: {
          id: string
          creator_id: string
          section_id: string
          type: PostType
          source_url: string | null
          image_url: string | null
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          section_id: string
          type?: PostType
          source_url?: string | null
          image_url?: string | null
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          section_id?: string
          type?: PostType
          source_url?: string | null
          image_url?: string | null
          display_order?: number
          created_at?: string
        }
      }
      post_products: {
        Row: {
          id: string
          post_id: string
          link_id: string
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          post_id: string
          link_id: string
          display_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          link_id?: string
          display_order?: number
          created_at?: string
        }
      }
      click_events: {
        Row: {
          id: string
          link_id: string
          visitor_country: string | null
          visitor_ip: string | null
          user_agent: string | null
          referer: string | null
          clicked_at: string
        }
        Insert: {
          id?: string
          link_id: string
          visitor_country?: string | null
          visitor_ip?: string | null
          user_agent?: string | null
          referer?: string | null
          clicked_at?: string
        }
        Update: {
          id?: string
          link_id?: string
          visitor_country?: string | null
          visitor_ip?: string | null
          user_agent?: string | null
          referer?: string | null
          clicked_at?: string
        }
      }
      conversions: {
        Row: {
          id: string
          link_id: string | null
          creator_id: string | null
          order_value: number | null
          commission: number | null
          currency: string
          status: ConversionStatus
          confirmed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          link_id?: string | null
          creator_id?: string | null
          order_value?: number | null
          commission?: number | null
          currency?: string
          status?: ConversionStatus
          confirmed_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          link_id?: string | null
          creator_id?: string | null
          order_value?: number | null
          commission?: number | null
          currency?: string
          status?: ConversionStatus
          confirmed_at?: string | null
          created_at?: string
        }
      }
      program_applications: {
        Row: {
          id: string
          creator_id: string
          program_id: string
          status: ApplicationStatus
          message: string | null
          applied_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          program_id: string
          status?: ApplicationStatus
          message?: string | null
          applied_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          program_id?: string
          status?: ApplicationStatus
          message?: string | null
          applied_at?: string
        }
      }
      social_verifications: {
        Row: {
          id: string
          creator_id: string
          platform: string
          handle: string | null
          followers: number | null
          verified_at: string | null
        }
        Insert: {
          id?: string
          creator_id: string
          platform: string
          handle?: string | null
          followers?: number | null
          verified_at?: string | null
        }
        Update: {
          id?: string
          creator_id?: string
          platform?: string
          handle?: string | null
          followers?: number | null
          verified_at?: string | null
        }
      }
      payout_requests: {
        Row: {
          id: string
          creator_id: string
          amount: number
          currency: string
          method: PayoutMethod
          method_details: Json | null
          status: string
          processed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          amount: number
          currency?: string
          method: PayoutMethod
          method_details?: Json | null
          status?: string
          processed_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          amount?: number
          currency?: string
          method?: PayoutMethod
          method_details?: Json | null
          status?: string
          processed_at?: string | null
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: {
      increment_link_clicks: {
        Args: { p_link_id: string }
        Returns: void
      }
      calculate_commission: {
        Args: { p_order_value: number; p_program_id: string }
        Returns: number
      }
      get_creator_earnings_summary: {
        Args: { p_creator_id: string }
        Returns: {
          total_earned: number
          pending: number
          confirmed: number
          total_clicks: number
          total_conversions: number
        }[]
      }
      get_clicks_by_day: {
        Args: { p_creator_id: string; p_days?: number }
        Returns: { day: string; clicks: number }[]
      }
    }
    Enums: {
      user_role: UserRole
      payout_method: PayoutMethod
      application_status: ApplicationStatus
      conversion_status: ConversionStatus
      section_type: SectionType
      post_type: PostType
    }
  }
}
