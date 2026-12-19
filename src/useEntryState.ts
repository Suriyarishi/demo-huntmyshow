import { useState } from 'react'

// Restore list filters for this browser history entry without storing user data in URLs.
export function useEntryState<T>(key: string, initial:T): [T,(value:T)=>void] {
  const [value,update] = useState<T>(()=>history.state?.filters?.[key] ?? initial)
  return [value, next=>{
    history.replaceState({...history.state, filters:{...history.state?.filters,[key]:next}}, '')
    update(next)
  }]
}
