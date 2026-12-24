import { useEffect, useRef, type ReactNode } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Maximize2, ScanLine, X } from 'lucide-react'

declare global {
  interface Window {
    HuntTicketDisplay?: { setScanMode: (active: boolean) => void }
  }
}

// This opaque demo reference cannot authorize entry. No contact or payment data.
function Code({ booking }: { booking: string }) {
  return (
    <QRCodeSVG
      value={'HMS-DEMO:' + booking}
      level="M"
      marginSize={4}
      size={145}
      bgColor="#FFFFFF"
      fgColor="#000000"
      title="Demo entry QR"
    />
  )
}

export function EntryStub({ booking, onShow }: { booking: string; onShow: () => void }) {
  return (
    <div className="entry-stub">
      <div className="entry-print">
        <Code booking={booking} />
      </div>
      <div className="entry-copy">
        <h3>Entry QR</h3>
        <p>Show this code at the entrance.</p>
        <button type="button" aria-haspopup="dialog" aria-label="Enlarge entry QR" onClick={onShow}>
          <Maximize2 size={14} />
          Tap to enlarge
        </button>
      </div>
    </div>
  )
}

export function EntryViewer({ booking, close, children }: { booking: string; close: () => void; children: ReactNode }) {
  const exit = useRef<HTMLButtonElement>(null)
  const dismiss = useRef(close)
  dismiss.current = close
  useEffect(() => {
    const oldFocus = document.activeElement
    exit.current?.focus({ preventScroll: true })
    let lock: WakeLockSentinel | undefined
    let epoch = 0
    function release() {
      epoch++
      window.HuntTicketDisplay?.setScanMode(false)
      void lock?.release().catch(() => {})
      lock = undefined
    }
    async function activate() {
      if (document.visibilityState !== 'visible') return
      const current = ++epoch
      if (window.HuntTicketDisplay) {
        window.HuntTicketDisplay.setScanMode(true)
        return
      }
      if (!navigator.wakeLock || (lock && !lock.released)) return
      try {
        const request = await navigator.wakeLock.request('screen')
        if (current !== epoch) await request.release()
        else lock = request
      } catch {
        /* The code remains usable on unsupported or battery-saving devices. */
      }
    }
    function visibility() {
      if (document.hidden) release()
      else void activate()
    }
    function back() {
      dismiss.current()
    }
    void activate()
    window.addEventListener('popstate', back)
    document.addEventListener('visibilitychange', visibility)
    window.addEventListener('pagehide', release)
    window.addEventListener('pageshow', visibility)
    return () => {
      window.removeEventListener('popstate', back)
      document.removeEventListener('visibilitychange', visibility)
      window.removeEventListener('pagehide', release)
      window.removeEventListener('pageshow', visibility)
      release()
      if (oldFocus instanceof HTMLElement) oldFocus.focus({ preventScroll: true })
    }
  }, [])
  function done() {
    if (history.state?.enlargedQR) history.back()
    else close()
  }
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Entry ticket and QR code"
      className="entry-viewer phone-scroll"
      onClick={event=>{if(event.target===event.currentTarget)done()}}
      onKeyDown={(e) => {
        if (e.key === 'Escape') done()
        if (e.key === 'Tab') {
          e.preventDefault()
          exit.current?.focus()
        }
      }}
    >
      <div className="entry-popup">
        <div className="entry-paper">
          <div className="show-pass entry-details">{children}</div>
          <div className="entry-code-panel">
            <div className="entry-focus">
              <Code booking={booking} />
            </div>
            <div className="entry-guide"><ScanLine size={17}/>Show this QR at the entrance</div>
          </div>
        </div>
        <button type="button" className="exit-entry" ref={exit} aria-label="Close entry ticket" onClick={done}>
          <X size={23} />
        </button>
      </div>
    </div>
  )
}
