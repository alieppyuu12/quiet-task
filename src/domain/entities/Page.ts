import type {
  PropertyValue,
  DatabaseSchemaProperty,
} from "../../types/database";

export type ViewType = "table" | "board";

export type View = {
  id: string;
  name: string;
  type: ViewType;
  filters: {
    property: string;
    value: unknown;
  }[];
  sorts?: {
    property: string;
    direction: "asc" | "desc";
  }[];
  options?: {
    groupBy?: string;
  };
};

export type PageVisibility = "private" | "workspace";

export type Page = {
  id: string;
  title: string;
  parentId: string | null;

  createdAt: number;
  updatedAt: number;

  properties?: Record<string, PropertyValue>;

  isDatabase?: boolean;
  schema?: Record<string, DatabaseSchemaProperty>;

  views?: View[];
  activeViewId?: string;

  visibility?: PageVisibility;
  workspaceId?: string;
  isFavorite?: boolean;
  lastOpenedAt?: number;

  order?: number;
};
