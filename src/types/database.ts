export type PropertyValue =
  | {
      type: 'select'
      value: string
    }
  | {
      type: 'date'
      value: number | null
    }
  | {
      type: 'text'
      value: string
    }

export type DatabaseSchemaProperty =
  | {
      type: 'select'
      options: string[]
    }
  | {
      type: 'date'
    }
  | {
      type: 'text'
    }
