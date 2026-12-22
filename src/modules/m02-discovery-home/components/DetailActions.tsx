import { useState } from 'react'
import { Bookmark, Share2 } from 'lucide-react'

const key = 'hunt.saved.v1'
export function savedShows(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : []
  } catch { return [] }
}

export function toggleSaved(id:string) {
  const list = new Set(savedShows())
  if (list.has(id)) list.delete(id)
  else list.add(id)
  localStorage.setItem(key,JSON.stringify([...list]))
  return [...list]
}

export function DetailActions({id,title,kind}:{id:string,title:string,kind:'movie'|'event'}) {
  const [saved, setSaved] = useState(() => savedShows().includes(id))
  const [notice, setNotice] = useState('')
  function toggle() {
    try {
      setSaved(toggleSaved(id).includes(id))
      setNotice(saved ? 'Removed from saved' : 'Saved on this device · View on Home')
    } catch { setNotice('Storage unavailable on this device') }
  }
  async function share() {
    const url = location.protocol === 'file:' ? location.href.split('#')[0] + '#/' + kind + 's/' + id : location.origin + '/' + kind + 's/' + id
    try {
      if (navigator.share) {
        await navigator.share({title,url})
        return
      }
      await navigator.clipboard.writeText(url)
      setNotice('Link copied')
    } catch(error) {
      if ((error as Error).name !== 'AbortError') window.prompt('Copy this link',url)
    }
  }
  return <div className="detail-actions">
    <button onClick={toggle} aria-label={'Save '+kind} aria-pressed={saved}><Bookmark size={19} fill={saved?'currentColor':'none'}/></button>
    <button onClick={share} aria-label={'Share '+kind}><Share2 size={18}/></button>
    {notice && <button className="save-notice" onClick={()=>setNotice('')}><span role="status">{notice}</span> ×</button>}
  </div>
}
