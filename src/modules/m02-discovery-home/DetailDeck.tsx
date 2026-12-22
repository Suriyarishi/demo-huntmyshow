import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Show } from './Discovery'

type Step = (direction:number)=>void
interface DeckProps<T extends Show> {
  item:T
  items:readonly T[]
  select:(item:T)=>void
  reduced:boolean
  render:(item:T, step:Step, standby:boolean)=>ReactNode
}

export function DetailArrows({kind,step}:{kind:Show['kind'];step:Step}){
  return <>
    <button className="film-skip prev" aria-label={'Previous '+kind} onClick={()=>step(-1)}><ChevronLeft size={20}/></button>
    <button className="film-skip next" aria-label={'Next '+kind} onClick={()=>step(1)}><ChevronRight size={20}/></button>
  </>
}

export function DetailIndex({items,item}:{items:readonly Show[];item:Show}){
  const name=item.kind==='movie'?'Movie':'Event'
  return <div className="film-index" role="img" aria-label={name+' '+(items.findIndex(i=>i.id===item.id)+1)+' of '+items.length}>
    {items.map(i=><i key={i.id} aria-current={i.id===item.id}/>)}
  </div>
}

type Axis = 'waiting'|'horizontal'|'pull'|'scroll'

// A swipe replaces the current detail page. Back still returns to the original listing.
// A second, inert copy is mounted only while the next ticket is being revealed.
export function DetailDeck<T extends Show>({item,items,select,reduced,render}:DeckProps<T>) {
  const deck=useRef<HTMLDivElement>(null)
  const step=useRef<(direction:number)=>void>(()=>{})
  const [incoming,setIncoming]=useState<T|null>(null)
  const choose=useRef(select)
  useLayoutEffect(()=>{choose.current=select})
  useLayoutEffect(()=>{
    const root=deck.current!
    const page=root.querySelector<HTMLElement>('.film-current')!
    const scroll=page.querySelector<HTMLElement>('.m2')!
    const hero=page.querySelector<HTMLElement>('.film-hero')!
    const idx=items.findIndex(x=>x.id===item.id)
    const neighbor=(dir:number)=>items[(idx+dir+items.length)%items.length]
    let direction=0,progress=0,raf=0,locked=false,blockClick=false
    let startX=0,startY=0,dx=0,started=0,width=1,mouse=false,active=false,canPull=false
    let axis:Axis='waiting'
    const focusSkip=history.state?.focusSkip
    if(focusSkip==='next'||focusSkip==='prev'){
      page.querySelector<HTMLButtonElement>('.film-skip.'+focusSkip)?.focus({preventScroll:true})
      history.replaceState({...history.state,focusSkip:null},'')
    }
    function draw(amount:number){
      progress=amount
      if(reduced)return
      const fold=Math.sin(amount*Math.PI)
      page.style.transform='translate3d('+direction*amount*108+'%,0,0) rotate('+direction*fold*3.2+'deg) scale('+(1-fold*.055)+')'
      page.style.borderRadius=fold*24+'px'
      const arrival=root.querySelector<HTMLElement>('.film-arrival')
      if(arrival){
        arrival.style.transform='translate3d('+(-direction*(1-amount)*23)+'%,0,0) scale('+(0.94+amount*.06)+')'
        arrival.style.opacity=String(.62+amount*.38)
      }
    }
    function reveal(dir:number){
      if(dir===direction)return
      direction=dir
      if(reduced)return
      flushSync(()=>setIncoming(neighbor(dir)))
      root.dataset.turn=dir>0?'right':'left'
    }
    function settle(commit:boolean){
      locked=true
      const from=progress,to=commit?1:0
      const start=performance.now()
      const duration=commit?Math.max(165,440*(1-from)):220
      const tick=(now:number)=>{
        const t=reduced?1:Math.min(1,Math.max(0,(now-start)/duration))
        draw(from+(to-from)*(1-(1-t)**3))
        if(t<1){raf=requestAnimationFrame(tick);return}
        if(commit){
          choose.current(neighbor(direction))
        }else{
          page.style.removeProperty('transform')
          page.style.removeProperty('border-radius')
          delete root.dataset.turn
          setIncoming(null)
          direction=progress=0
          locked=false
        }
      }
      raf=requestAnimationFrame(tick)
    }
    step.current=dir=>{
      if(locked||active||root.querySelector('dialog[open]')||items.length<2)return
      reveal(dir)
      draw(0)
      settle(true)
    }
    function key(e:KeyboardEvent){
      if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||e.defaultPrevented||
        document.querySelector('dialog[open],[role="dialog"], [data-gate-open]')||
        (e.target as Element).closest('input,textarea,select,.m-track,aside'))return
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault()
        step.current(e.key==='ArrowRight'?1:-1)
      }
    }
    function start(x:number,y:number,target:Element,isMouse:boolean){
      blockClick=false
      if(locked||active||target.closest('.m-track,.cine-tools,.cine-foot,dialog,.film-skip')||items.length<2)return
      const rect=root.getBoundingClientRect()
      if(!isMouse && (x-rect.left<14||rect.right-x<14))return
      active=true
      mouse=isMouse
      width=rect.width
      axis='waiting'
      startX=x;startY=y;dx=0
      started=performance.now()
      canPull=scroll.scrollTop<=0&&!!target.closest('.film-hero,.film-info')&&!reduced
    }
    function move(x:number,y:number,e:Event){
      if(!active)return
      dx=x-startX
      const dy=y-startY
      if(axis==='waiting'){
        if(Math.max(Math.abs(dx),Math.abs(dy))<8)return
        axis=Math.abs(dx)>Math.abs(dy)*1.35?'horizontal':canPull&&dy>0?'pull':'scroll'
      }
      if(axis==='scroll')return
      if(e.cancelable)e.preventDefault()
      blockClick=true
      if(axis==='pull'){
        hero.classList.add('stretching')
        hero.style.setProperty('--stretch',Math.max(0,Math.min(1,dy/width)).toString())
      }else{
        reveal(dx>0?1:-1)
        draw(Math.min(.96,Math.abs(dx)/width))
      }
    }
    function finish(cancel=false){
      if(!active)return
      active=false
      if(axis==='pull'){
        hero.classList.remove('stretching')
        hero.style.removeProperty('--stretch')
      }
      if(axis==='horizontal'){
        const distance=Math.abs(dx)
        const fast=distance>32&&distance/Math.max(1,performance.now()-started)>.48
        settle(!cancel&&(distance>=width*.22||fast))
      }
    }
    function touchStart(e:TouchEvent){
      if(e.touches.length!==1){finish(true);return}
      start(e.touches[0].clientX,e.touches[0].clientY,e.target as Element,false)
    }
    function touchMove(e:TouchEvent){
      if(e.touches.length>1){finish(true);return}
      if(!mouse&&e.touches.length===1)move(e.touches[0].clientX,e.touches[0].clientY,e)
    }
    function touchEnd(){if(!mouse)finish()}
    function cancel(){finish(true)}
    function mouseDown(e:MouseEvent){
      if(e.button===0)start(e.clientX,e.clientY,e.target as Element,true)
    }
    function mouseMove(e:MouseEvent){if(mouse)move(e.clientX,e.clientY,e)}
    function mouseUp(){if(mouse)finish()}
    function guard(e:MouseEvent){
      if(locked||(blockClick&&e.detail!==0)){e.preventDefault();e.stopPropagation();blockClick=false}
    }
    const controller=new AbortController()
    const signal=controller.signal
    root.addEventListener('touchstart',touchStart,{passive:true,signal})
    root.addEventListener('touchmove',touchMove,{passive:false,signal})
    root.addEventListener('touchend',touchEnd,{signal})
    root.addEventListener('touchcancel',cancel,{signal})
    root.addEventListener('mousedown',mouseDown,{signal})
    root.addEventListener('click',guard,{capture:true,signal})
    window.addEventListener('mousemove',mouseMove,{signal})
    window.addEventListener('mouseup',mouseUp,{signal})
    window.addEventListener('blur',cancel,{signal})
    window.addEventListener('keydown',key,{signal})
    return ()=>{
      controller.abort()
      cancelAnimationFrame(raf)
    }
  },[item.id,items,reduced])

  return <div ref={deck} className="film-deck">
    {incoming&&<div key={incoming.id} className="film-arrival" inert aria-hidden="true">{render(incoming,()=>{},true)}</div>}
    <div className="film-current">{render(item,d=>step.current(d),false)}</div>
  </div>
}
