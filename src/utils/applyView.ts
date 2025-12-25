import type { Page, View } from '../types/page'

export function applyView(rows: Page[], view?: View) {
  if (!view) return rows

  let result = [...rows]

  // FILTERS
  if (view.filters?.length) {
    view.filters.forEach(f => {
      result = result.filter(r => {
        const v = r.properties?.[f.property]?.value
        return v === f.value
      })
    })
  }

  // SORTS
  if (view.sorts?.length) {
    view.sorts.forEach(s => {
      result.sort((a, b) => {
        const av = a.properties?.[s.property]?.value
        const bv = b.properties?.[s.property]?.value
        if (av == null && bv == null) return 0
        if (av == null) return 1
        if (bv == null) return -1
        return s.direction === 'asc'
          ? av > bv ? 1 : -1
          : av < bv ? 1 : -1
      })
    })
  }

  return result
}
