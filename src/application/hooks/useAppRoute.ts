'use client'

import { useState } from 'react'

export type AppRoute =
  | { type: 'home' }
  | { type: 'page'; pageId: string }

export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>({ type: 'home' })

  return {
    route,
    goHome: () => setRoute({ type: 'home' }),
    openPage: (pageId: string) =>
      setRoute({ type: 'page', pageId }),
  }
}
