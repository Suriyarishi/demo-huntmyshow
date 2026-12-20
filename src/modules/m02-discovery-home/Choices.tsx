import { useRef } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'

interface ChoiceProps {
  label: string
  value: string
  options: string[]
  choose: (s: string) => void
}

export function Choice({ label, value, options, choose }: ChoiceProps) {
  const ref = useRef<HTMLDialogElement>(null)

  // Native dialogs escape the scaled phone frame. Keep the sheet within its visible bounds.
  function show(button: HTMLButtonElement) {
    const frame = button.closest('.m2')!
    const node = ref.current!
    const position = () => {
      const {top, left, width, height} = frame.getBoundingClientRect()
      Object.assign(node.style, {
        top: top+'px', left: left+'px', width: width+'px', height: height+'px'
      })
    }
    position()
    node.showModal()
    const observer = new ResizeObserver(position)
    observer.observe(frame)
    window.addEventListener('resize', position)
    node.addEventListener('close', () => {
      observer.disconnect()
      window.removeEventListener('resize', position)
    }, { once: true })
  }

  return <>
    <button aria-haspopup="dialog" aria-label={label+', '+value}
      aria-pressed={value!=='All'} onClick={e=>show(e.currentTarget)}>
      {value==='All'?label:value}<ChevronDown size={14}/>
    </button>
    <dialog className="m-picker" ref={ref} aria-label={label}
      onClick={e=>{if(e.target===e.currentTarget) ref.current?.close()}}>
      <div>
        <header>
          <h2>{label}</h2>
          <button aria-label="Close" onClick={()=>ref.current?.close()}><X size={20}/></button>
        </header>
        {['All',...options].map(opt=>
          <button key={opt} aria-pressed={opt===value}
            onClick={()=>{choose(opt);ref.current?.close()}}>
            {opt}{opt===value&&<Check size={18}/>}
          </button>
        )}
      </div>
    </dialog>
  </>
}
