const systemMotion=matchMedia('(prefers-reduced-motion: reduce)')
systemMotion.addEventListener('change',e=>{
  reduce=e.matches
  document.body.classList.toggle('reduced',reduce)
  if(!s){
    if(reduce)for(const el of $$('.sheet'))el.getAnimations().forEach(anim=>anim.finish())
    $('.backdrop').style.setProperty('--scroll','0px')
    portraitDraw(false)
  }
})

function swipe(node,callback){
  let start=null, suppressUntil=0
  const opts={passive:true}
  node.addEventListener('touchstart',e=>{
    start=e.touches.length===1?e.touches[0]:null
    suppressUntil=0
  },opts)
  node.addEventListener('touchcancel',()=>{start=null},opts)
  node.addEventListener('touchend',e=>{
    const end=e.changedTouches[0], first=start
    start=null
    if(!first||e.touches.length||first.identifier!==end.identifier)return
    const dx=end.clientX-first.clientX,dy=end.clientY-first.clientY
    if(Math.abs(dx)>=Math.min(48,node.clientWidth*.095)&&Math.abs(dx)>1.24*Math.abs(dy)){
      suppressUntil=performance.now()+400
      callback(dx<0?1:-1)
    }
  },opts)
  node.addEventListener('click',e=>{
    if(e.detail&&performance.now()<suppressUntil){
      e.preventDefault()
      e.stopImmediatePropagation()
    }
  },true)
}

function wheelSlides(hero){
  let distance=0,last=-Infinity,direction=0,consumed=false
  hero.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||dlg.open)return
    const shift=e.shiftKey&&e.deltaX===0
    const x=shift?e.deltaY:e.deltaX
    if(!x||(!shift&&Math.abs(x)<Math.abs(e.deltaY)*1.22))return
    if(e.cancelable)e.preventDefault()
    const delta=x*(e.deltaMode===1?16:e.deltaMode===2?hero.clientWidth:1)
    const now=performance.now(), sign=Math.sign(x)
    // Ignore the decaying tail of a trackpad fling, but allow an intentional reversal.
    if(now-last>165||(direction!==sign&&Math.abs(delta)>4)){
      consumed=false
      distance=0
    }
    last=now
    if(consumed)return
    direction=sign
    distance+=delta
    if(Math.abs(distance)>=36){
      consumed=true
      switchSlide(slide+Math.sign(distance))
    }
  },{passive:false})
}

// Each sheet visits the same three positions. Depth changes only at maximum separation.
const sheetPoses=[
  'translate(0%, 0%) rotate(-2deg) scale(1.04)',
  'translate(24%, 6%) rotate(14deg) scale(.96)',
  'translate(-24%, -12%) rotate(-14deg) scale(.96)'
]
const fannedPoses=[
  'translate(-31%, -68%) rotate(-7deg) scale(.97)',
  'translate(0%, -2%) rotate(0deg) scale(.97)',
  'translate(30%, 65%) rotate(7deg) scale(.97)'
]
async function arrangeSheets(target,spread){
  const panel=$('.stackspace'), sheets=$$('.sheet')
  panel.requestedStep=target
  panel.classList.toggle('spread',spread)
  $$act('layers').setAttribute('aria-pressed',spread)
  if(panel.moving)return
  panel.moving=true
  try{
    do{
      const from=Number(panel.dataset.step)
      const wasOpen=!!panel.fanned
      const open=panel.classList.contains('spread')
      const to=wasOpen&&!open?from:panel.requestedStep
      const change=to!==from
      const sign=(to-from+3)%3===1?1:-1
      const jobs=sheets.map((sheet,i)=>{
        const oldSlot=(i-from+3)%3,newSlot=(i-to+3)%3
        const oldPose=wasOpen?fannedPoses[i]:sheetPoses[oldSlot]
        const pose=open?fannedPoses[i]:sheetPoses[newSlot]
        const z=open?i+1:newSlot===0?3:1
        sheet.style.transform=pose
        sheet.style.zIndex=z
        if(reduce||oldPose===pose)return
        let frames
        if(change&&!open&&!wasOpen){
          const arriving=i===to, leaving=i===from
          const side=arriving?sign:-sign
          const mid=arriving||leaving
            ?`translate(${side*55}%, ${arriving?-8:6}%) rotate(${side*11}deg) scale(.85)`
            :'translate(0%, -5%) rotate(0deg) scale(.88)'
          const startZ=leaving?3:arriving?2:1,endZ=arriving?3:leaving?2:1
          frames=[
            {transform:oldPose,zIndex:startZ,offset:0,easing:'cubic-bezier(.42,0,.36,1)'},
            {transform:mid,zIndex:startZ,offset:.459},
            {transform:mid,zIndex:endZ,offset:.46,easing:'cubic-bezier(.24,.04,.16,1)'},
            {transform:pose,zIndex:endZ,offset:1}
          ]
        }else{
          frames=[{transform:oldPose},{transform:pose}]
        }
        return sheet.animate(frames,{duration:change?740:510,easing:change?'linear':'cubic-bezier(.2,.72,.23,1)'}).finished
      })
      panel.fanned=open
      panel.dataset.step=to
      await Promise.allSettled(jobs)
    }while(panel.isConnected&&(panel.requestedStep!==Number(panel.dataset.step)||panel.fanned!==panel.classList.contains('spread')))
  }finally{
    panel.moving=false
  }
}
