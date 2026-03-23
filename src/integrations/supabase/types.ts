export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type ProfileRole = 'athlete' | 'coach' | 'admin' | 'parent';

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          role: ProfileRole
          email: string | null
          sport: string
          age: number | null
          gender: 'male' | 'female' | 'other' | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name?: string
          role?: ProfileRole
          email?: string | null
          sport?: string
          age?: number | null
          gender?: 'male' | 'female' | 'other' | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          role?: ProfileRole
          email?: string | null
          sport?: string
          age?: number | null
          gender?: 'male' | 'female' | 'other' | null
          updated_at?: string
        }
      }
      performances: {
        Row: {
          id: string
          user_id: string
          event: string
          value: number
          unit: string
          date: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          event: string
          value: number
          unit?: string
          date: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          event?: string
          value?: number
          unit?: string
          date?: string
          notes?: string | null
        }
      }
      qualification_standards: {
        Row: {
          id: string
          event: string
          age_group: 'U14' | 'U16' | 'U18' | 'U20' | 'senior'
          gender: 'male' | 'female' | 'all'
          level: 'regional' | 'national' | 'international'
          unit: string
          threshold: number
          higher_is_better: boolean
          created_at: string
        }
        Insert: {
          id?: string
          event: string
          age_group: 'U14' | 'U16' | 'U18' | 'U20' | 'senior'
          gender: 'male' | 'female' | 'all'
          level: 'regional' | 'national' | 'international'
          unit?: string
          threshold: number
          higher_is_better?: boolean
          created_at?: string
        }
        Update: {
          event?: string
          age_group?: 'U14' | 'U16' | 'U18' | 'U20' | 'senior'
          gender?: 'male' | 'female' | 'all'
          level?: 'regional' | 'national' | 'international'
          unit?: string
          threshold?: number
          higher_is_better?: boolean
        }
      }
      parent_children: {
        Row: {
          id: string
          parent_id: string
          athlete_id: string
          created_at: string
        }
        Insert: {
          id?: string
          parent_id: string
          athlete_id: string
          created_at?: string
        }
        Update: {
          parent_id?: string
          athlete_id?: string
        }
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}
