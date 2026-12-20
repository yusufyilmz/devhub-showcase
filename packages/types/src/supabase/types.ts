import type { Database as GeneratedDatabase, Json } from "./database.generated";

export type { Json };

type Generated = GeneratedDatabase["public"];
type GeneratedTables = Generated["Tables"];

/** Replaces column types that PostgreSQL enforces with a check constraint. */
type WithColumns<Name extends keyof GeneratedTables, Columns> = Omit<
  GeneratedTables[Name],
  "Row" | "Insert" | "Update"
> & {
  Row: Omit<GeneratedTables[Name]["Row"], keyof Columns> & Columns;
  Insert: Omit<GeneratedTables[Name]["Insert"], keyof Columns> & Columns;
  Update: Omit<GeneratedTables[Name]["Update"], keyof Columns> & Partial<Columns>;
};

/** Removes columns that must not change after a row is created. */
type LockColumns<
  Name extends keyof GeneratedTables,
  Columns extends keyof GeneratedTables[Name]["Update"],
> = Omit<GeneratedTables[Name], "Update"> & {
  Update: Omit<GeneratedTables[Name]["Update"], Columns>;
};

type LockRow<Name extends keyof GeneratedTables> = Omit<GeneratedTables[Name], "Update"> & {
  Update: Record<PropertyKey, never>;
};

/** PostgreSQL computes visibility, so it can be read but not written. */
type PublicationTable<Name extends "portfolio_publications" | "portfolio_public_cvs"> = Omit<
  GeneratedTables[Name],
  "Row" | "Insert" | "Update"
> & {
  Row: Omit<GeneratedTables[Name]["Row"], "visibility"> & {
    visibility: "public" | "unlisted" | "password";
  };
  Insert: Omit<GeneratedTables[Name]["Insert"], "visibility">;
  Update: Omit<GeneratedTables[Name]["Update"], "visibility">;
};

type CompanionColumns = { app: "studio" | "fitness" };
type CompanionProgress = WithColumns<"companion_feature_progress", CompanionColumns>;

/** PostgreSQL does not record which function arguments accept null. */
type WithArgs<Name extends keyof Generated["Functions"], Args> = Omit<
  Generated["Functions"][Name],
  "Args"
> & { Args: Omit<Generated["Functions"][Name]["Args"], keyof Args> & Args };

interface CustomTables {
  companion_feature_progress: Omit<CompanionProgress, "Insert" | "Update"> & {
    Insert: Omit<CompanionProgress["Insert"], "completed_at">;
    Update: never;
  };
  companion_features: WithColumns<"companion_features", CompanionColumns>;
  job_alert_addresses: LockColumns<"job_alert_addresses", "user_id">;
  job_alert_imports: LockRow<"job_alert_imports">;
  job_applications: LockColumns<"job_applications", "listing_id" | "updated_at" | "user_id">;
  job_import_reports: LockRow<"job_import_reports">;
  job_listings: LockColumns<"job_listings", "id" | "user_id">;
  job_matches: LockColumns<
    "job_matches",
    | "created_at"
    | "cv_revision"
    | "explanation"
    | "listing_id"
    | "notified_at"
    | "score"
    | "user_id"
  >;
  job_push_devices: LockColumns<"job_push_devices", "id" | "user_id">;
  job_scan_runs: LockRow<"job_scan_runs">;
  job_searches: LockColumns<"job_searches", "due_at" | "failures" | "id" | "lease" | "user_id">;
  portfolio_cv_variants: LockColumns<"portfolio_cv_variants", "owner_id">;
  portfolio_profile_history: LockColumns<"portfolio_profile_history", "profile_id" | "revision">;
  portfolio_profiles: LockColumns<"portfolio_profiles", "id" | "managed_by" | "owner_id">;
  portfolio_public_cvs: PublicationTable<"portfolio_public_cvs">;
  portfolio_publications: PublicationTable<"portfolio_publications">;
  portfolio_section_templates: LockColumns<"portfolio_section_templates", "owner_id">;
  /** The hosted database renamed _ProjectToSkill without a migration. */
  project_skills: {
    Row: {
      project_id: string;
      skill_id: string;
    };
    Insert: {
      project_id: string;
      skill_id: string;
    };
    Update: {
      project_id?: string;
      skill_id?: string;
    };
    Relationships: [
      {
        foreignKeyName: "_ProjectToSkill_A_fkey";
        columns: ["project_id"];
        isOneToOne: false;
        referencedRelation: "projects";
        referencedColumns: ["id"];
      },
      {
        foreignKeyName: "_ProjectToSkill_B_fkey";
        columns: ["skill_id"];
        isOneToOne: false;
        referencedRelation: "skills";
        referencedColumns: ["id"];
      },
    ];
  };
}

interface CustomFunctions {
  accept_linkedin_alert: WithArgs<"accept_linkedin_alert", { match_score: number | null }>;
  pageforge_save_builder_record: WithArgs<
    "pageforge_save_builder_record",
    { base_page_revision: number | null }
  >;
}

type Merge<Base, Custom> = {
  [Name in keyof Base | keyof Custom]: Name extends keyof Custom
    ? Custom[Name]
    : Name extends keyof Base
      ? Base[Name]
      : never;
};

export interface Database {
  public: Omit<Generated, "Functions" | "Tables"> & {
    Functions: Merge<Generated["Functions"], CustomFunctions>;
    Tables: Merge<GeneratedTables, CustomTables>;
  };
}

type PublicSchema = Database[Extract<keyof Database, "public">];

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    ? (PublicSchema["Tables"] & PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  PublicTableNameOrOptions extends keyof PublicSchema["Tables"] | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  PublicTableNameOrOptions extends keyof PublicSchema["Tables"] | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  PublicEnumNameOrOptions extends keyof PublicSchema["Enums"] | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database;
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;
