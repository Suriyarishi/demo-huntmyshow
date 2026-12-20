import { useLayoutEffect, useRef } from 'react'

// Animate the real ticket stubs, so undo never leaves a floating copy behind.
export function useSeatMotion(seats:string[], reduced:boolean) {
  const area = useRef<HTMLDivElement>(null)
  const previous = useRef(seats)
  useLayoutEffect(()=>{
    const old = previous.current
    previous.current = seats
    const root = area.current?.closest<HTMLElement>('.booking')
    if(!root || !root.animate) return
    if(reduced || matchMedia('(prefers-reduced-motion: reduce)').matches){
      root.querySelectorAll('[data-seat],[data-stub]').forEach(el=>el.getAnimations().forEach(a=>a.cancel()))
      return
    }
    // The studio phone can be scaled independently of browser zoom.
    const bounds = root.getBoundingClientRect()
    const scale = bounds.width/root.offsetWidth
    if(!scale) return
    const viewport = root.querySelector('.scroll')!.getBoundingClientRect()
    const pan = root.querySelector('.pan')!.getBoundingClientRect()
    old.filter(id=>!seats.includes(id)).forEach(id=>{
      const button = root.querySelector<HTMLElement>('[data-seat="'+id+'"]')
      button?.getAnimations().forEach(a=>a.cancel())
      button?.animate([{transform:'scale(.86)'},{transform:'scale(1)'}],{duration:165,easing:'ease-out'})
    })
    seats.filter(id=>!old.includes(id)).forEach((id,i)=>{
      const seat = root.querySelector<HTMLElement>('[data-seat="'+id+'"]')
      const stub = root.querySelector<HTMLElement>('[data-stub="'+id+'"]')
      if(!seat || !stub) return
      seat.getAnimations().forEach(a=>a.cancel())
      const start = seat.getBoundingClientRect(), end = stub.getBoundingClientRect()
      const x = (start.left+start.width/2-end.left-end.width/2)/scale
      const y = (start.top+start.height/2-end.top-end.height/2)/scale
      if(start.bottom<viewport.top || start.top>viewport.bottom || start.right<pan.left || start.left>pan.right) return
      const delay = i*55
      seat.animate([
        {transform:'perspective(160px) rotateX(0) scale(1)'},
        {transform:'perspective(160px) rotateX(-24deg) scale(.82)',offset:.23},
        {transform:'perspective(160px) rotateX(12deg) scale(1.13)',offset:.57},
        {transform:'perspective(160px) rotateX(0) scale(1)'}
      ],{duration:330,delay,easing:'ease-out'})
      const bend = start.left < bounds.left+bounds.width/2 ? 1 : -1
      const lift = Math.min(46,(start.top-viewport.top)/scale)
      const frames:Keyframe[] = []
      for(let k=0;k<=32;k++){
        const t=k/32, arc=Math.sin(Math.PI*t)
        const dx=x*(1-t)+bend*arc*38
        const dy=y*(1-t*t)-arc*lift
        frames.push({
          transform:'translate('+dx+'px,'+dy+'px) rotate('+(-bend*arc*17)+'deg) scale('+(0.62+.38*t+1.06*arc)+')',
          opacity:Math.min(1,t*6),offset:t*.87
        })
      }
      frames.push({transform:'scale(1.18)',offset:.94},{transform:'scale(1)',offset:1})
      stub.animate(frames,{duration:540,delay:delay+55,fill:'backwards',easing:'cubic-bezier(.2,.1,.28,1)'})
    })
  },[seats,reduced])
  return area
}
