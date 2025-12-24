export type PropertyValue =
  | { type: 'text'; value: string }
  | { type: 'select'; value: string }
  | { type: 'date'; value: number | null }
  | { type: 'relation'; value: string[] }

export type DatabaseSchemaProperty =
  | {
      type: 'select'
      options: string[]
    }
  | {
      type: 'date'
    }
