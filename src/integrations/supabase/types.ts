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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          audience: string
          body: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          starts_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          body?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          starts_at?: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          body?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          starts_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          allow_teacher_requests: boolean
          announcement: string
          id: number
          pass_percent: number
          platform_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allow_teacher_requests?: boolean
          announcement?: string
          id?: number
          pass_percent?: number
          platform_name?: string
          updated_at?: string
        }
        Update: {
          allow_teacher_requests?: boolean
          announcement?: string
          id?: number
          pass_percent?: number
          platform_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      attempt_answers: {
        Row: {
          answer_text: string
          attempt_id: string
          id: string
          marked_for_review: boolean
          marks_awarded: number | null
          question_id: string
          selected_option: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_text?: string
          attempt_id: string
          id?: string
          marked_for_review?: boolean
          marks_awarded?: number | null
          question_id: string
          selected_option?: number | null
          updated_at?: string
        }
        Update: {
          answer_text?: string
          attempt_id?: string
          id?: string
          marked_for_review?: boolean
          marks_awarded?: number | null
          question_id?: string
          selected_option?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempt_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "exam_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempt_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
        }
        Relationships: []
      }
      exam_attempts: {
        Row: {
          candidate_name: string
          deadline: string
          exam_id: string
          id: string
          roll_number: string
          score: number
          started_at: string
          status: string
          student_id: string
          submitted_at: string | null
          tab_switches: number
          total_marks: number
        }
        ComputedFields: never
        Insert: {
          candidate_name?: string
          deadline: string
          exam_id: string
          id?: string
          roll_number?: string
          score?: number
          started_at?: string
          status?: string
          student_id: string
          submitted_at?: string | null
          tab_switches?: number
          total_marks?: number
        }
        Update: {
          candidate_name?: string
          deadline?: string
          exam_id?: string
          id?: string
          roll_number?: string
          score?: number
          started_at?: string
          status?: string
          student_id?: string
          submitted_at?: string | null
          tab_switches?: number
          total_marks?: number
        }
        Relationships: [
          {
            foreignKeyName: "exam_attempts_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          created_at: string
          description: string
          duration_minutes: number
          end_at: string | null
          id: string
          settings: NonNullable<Json>
          start_at: string | null
          status: string
          subject: string
          teacher_id: string
          title: string
          total_marks: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          duration_minutes?: number
          end_at?: string | null
          id?: string
          settings?: NonNullable<Json>
          start_at?: string | null
          status?: string
          subject: string
          teacher_id: string
          title: string
          total_marks?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          duration_minutes?: number
          end_at?: string | null
          id?: string
          settings?: NonNullable<Json>
          start_at?: string | null
          status?: string
          subject?: string
          teacher_id?: string
          title?: string
          total_marks?: number
          updated_at?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          admin_note: string
          attempt_id: string | null
          category: string
          created_at: string
          id: string
          message: string
          rating: number | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string
          attempt_id?: string | null
          category?: string
          created_at?: string
          id?: string
          message: string
          rating?: number | null
          status?: string
          user_id?: string
        }
        Update: {
          admin_note?: string
          attempt_id?: string | null
          category?: string
          created_at?: string
          id?: string
          message?: string
          rating?: number | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      phone_verification_challenges: {
        Row: {
          attempts: number
          code_hash: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          user_id: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "phone_verification_challenges_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_status: Database["public"]["Enums"]["account_status"]
          contact_number: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          phone_verified: boolean
          phone_verified_at: string | null
          requested_role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          account_status?: Database["public"]["Enums"]["account_status"]
          contact_number?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id: string
          phone_verified?: boolean
          phone_verified_at?: string | null
          requested_role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          username?: string | null
        }
        Update: {
          account_status?: Database["public"]["Enums"]["account_status"]
          contact_number?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          phone_verified?: boolean
          phone_verified_at?: string | null
          requested_role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      questions: {
        Row: {
          approval_status: string
          correct_answer: number
          created_at: string
          created_by: string
          difficulty: string
          exam_id: string | null
          explanation: string
          id: string
          marks: number
          model_answer: string
          options: NonNullable<Json>
          question_text: string
          question_type: string
          topic: string
          word_limit: number | null
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          correct_answer: number
          created_at?: string
          created_by?: string
          difficulty?: string
          exam_id?: string | null
          explanation?: string
          id?: string
          marks?: number
          model_answer?: string
          options: NonNullable<Json>
          question_text: string
          question_type: string
          topic?: string
          word_limit?: number | null
        }
        Update: {
          approval_status?: string
          correct_answer?: number
          created_at?: string
          created_by?: string
          difficulty?: string
          exam_id?: string | null
          explanation?: string
          id?: string
          marks?: number
          model_answer?: string
          options?: NonNullable<Json>
          question_text?: string
          question_type?: string
          topic?: string
          word_limit?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
        ]
      }
      study_materials: {
        Row: {
          created_at: string
          description: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          subject: string
          teacher_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          file_name: string
          file_path: string
          file_size?: number
          id?: string
          subject?: string
          teacher_id?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          subject?: string
          teacher_id?: string
          title?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      _finalize_attempt: { Args: { _attempt_id: string }; Returns: undefined }
      _finalize_expired: { Args: { _student: string }; Returns: undefined }
      admin_activity: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_approve_teacher: { Args: { _user_id: string }; Returns: undefined }
      admin_delete_announcement: { Args: { _id: string }; Returns: undefined }
      admin_grant_admin: { Args: { _user_id: string }; Returns: undefined }
      admin_purge_user: { Args: { _user_id: string }; Returns: undefined }
      admin_report: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_save_announcement: {
        Args: {
          _audience: string
          _body: string
          _expires: string
          _id: string
          _starts: string
          _title: string
        }
        Returns: string
      }
      admin_set_account_status: {
        Args: {
          _status: Database["public"]["Enums"]["account_status"]
          _user_id: string
        }
        Returns: undefined
      }
      admin_update_feedback: {
        Args: { _id: string; _note: string; _status: string }
        Returns: undefined
      }
      admin_update_settings: {
        Args: {
          _allow: boolean
          _announcement: string
          _name: string
          _pass: number
        }
        Returns: undefined
      }
      create_phone_challenge: {
        Args: { _code_hash: string; _phone: string }
        Returns: Json
      }
      discard_phone_challenge: {
        Args: { _challenge_id: string }
        Returns: undefined
      }
      get_attempt: { Args: { _attempt_id: string }; Returns: Json }
      grade_short_answer: {
        Args: { _answer_id: string; _marks: number }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      manage_exam: {
        Args: { _action: string; _id: string }
        Returns: undefined
      }
      mark_notifications_read: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      report_tab_switch: { Args: { _attempt_id: string }; Returns: Json }
      request_teacher_access: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      save_answer: {
        Args: {
          _attempt_id: string
          _question_id: string
          _review: boolean
          _selected: number
          _text: string
        }
        Returns: undefined
      }
      save_exam: {
        Args: { _exam: Json; _question_ids: string[] }
        Returns: string
      }
      staff_attempt_detail: { Args: { _attempt_id: string }; Returns: Json }
      staff_exam_attempts: { Args: { _exam_id: string }; Returns: Json }
      start_attempt: { Args: { _exam_id: string }; Returns: string }
      start_exam_attempt: {
        Args: { _exam_id: string; _name: string; _roll: string }
        Returns: string
      }
      student_certificates: { Args: Record<PropertyKey, never>; Returns: Json }
      student_exams: { Args: Record<PropertyKey, never>; Returns: Json }
      submit_attempt: { Args: { _attempt_id: string }; Returns: undefined }
      teacher_live_attempts: { Args: Record<PropertyKey, never>; Returns: Json }
      verify_certificate: { Args: { _code: string }; Returns: Json }
      verify_phone_code: { Args: { _code_hash: string }; Returns: undefined }
    }
    Enums: {
      account_status: "active" | "pending" | "inactive"
      app_role: "student" | "teacher" | "admin"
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
      account_status: ["active", "pending", "inactive"],
      app_role: ["student", "teacher", "admin"],
    },
  },
} as const
