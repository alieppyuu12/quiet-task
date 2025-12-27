import type { Page } from '../entities/Page'
import type { View } from '../entities/View'

export function resolveView(rows: Page[], view?: View): Page[] {
  if (!view) return rows

  let result = [...rows]

  if (view.filters.length > 0) {
    for (const filter of view.filters) {
      result = result.filter(row => {
        const value = row.properties?.[filter.property]?.value
        return value === filter.value
      })
    }
  }

  if (view.sorts && view.sorts.length > 0) {
    for (const sort of view.sorts) {
      result = [...result].sort((a, b) => {
        const av = a.properties?.[sort.property]?.value
        const bv = b.properties?.[sort.property]?.value

        if (av == null && bv == null) return 0
        if (av == null) return 1
        if (bv == null) return -1

        return sort.direction === 'asc'
          ? av > bv ? 1 : -1
          : av < bv ? 1 : -1
      })
    }
  }

  return result
}
