export type ViewType = 'table' | 'board'

export type ViewFilter = {
  property: string
  value: unknown
}

export type ViewSort = {
  property: string
  direction: 'asc' | 'desc'
}

export type ViewOptions = {
  groupBy?: string
}

export type View = {
  id: string
  name: string

  type: ViewType

  filters: ViewFilter[]
  sorts?: ViewSort[]
  options?: ViewOptions
}
