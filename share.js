// PDF download and sharing for the user's letter. Runs entirely in the browser.
// Each A4 page is drawn on a canvas, so Hindi and Bengali are shaped by the browser,
// then the pages are packed into a small PDF as JPEG images.
const A4={w:1240,h:1754,margin:130}
// Formal layout: sender block with a rule under it, bold subject and headings,
// tab-separated lines as a bordered two-column table, numbered points with a hanging indent.
function wrapLines(ctx,text,width){
  const out=[];let row=''
  for(const word of text.split(/(\s+)/)){
    const next=row+word
    if(row&&ctx.measureText(next.trimEnd()).width>width){out.push(row.trimEnd());row=word.trimStart()}
    else row=next
    while(ctx.measureText(row.trimEnd()).width>width){let cut=row.length;while(cut>1&&ctx.measureText(row.slice(0,cut)).width>width)cut--;out.push(row.slice(0,cut));row=row.slice(cut)}
  }
  out.push(row.trimEnd());return out
}
async function letterPages(text){
  const family='DM, HI, BN, sans-serif'
  try{await Promise.all(['400','700'].map(w=>document.fonts.load(`${w} 30px DM`,text)));await document.fonts.ready}catch{}
  const pages=[],size=25,line=Math.round(size*1.55),left=A4.margin,width=A4.w-2*A4.margin
  const font=(bold=false,px=size)=>`${bold?'700 ':''}${px}px ${family}`
  const fresh=()=>{const c=document.createElement('canvas');c.width=A4.w;c.height=A4.h;const x=c.getContext('2d')
    x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#111';x.textBaseline='top';x.font=font();pages.push(c);return x}
  let ctx=fresh(),y=A4.margin
  const room=h=>{if(y+h>A4.h-A4.margin){ctx=fresh();y=A4.margin}}
  const isHeading=l=>/:$/.test(l.trim())&&l.trim().length<44
  const isSubject=l=>/^(Subject|विषय|বিষয়)\s*:/.test(l.trim())
  const rows=text.split('\n')
  let first=true,ruled=false
  for(let i=0;i<rows.length;i++){
    const raw=rows[i]
    if(!raw.trim()){if(first===false&&!ruled){room(line);ctx.save();ctx.strokeStyle='#b59a4a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(left,y+line*.3);ctx.lineTo(left+width,y+line*.3);ctx.stroke();ctx.restore();ruled=true;y+=line*.75}else y+=line*.5;continue}
    if(raw.includes('\t')){ // a table: this row and the tab rows after it
      const table=[];while(i<rows.length&&rows[i].includes('\t')){table.push(rows[i].split('\t'));i++}i--
      const col=Math.round(width*.36),pad=12
      for(const [k,...rest] of table){
        ctx.font=font(true);const kl=wrapLines(ctx,k.trim(),col-2*pad)
        ctx.font=font();const vl=wrapLines(ctx,rest.join(' ').trim(),width-col-2*pad)
        const h=Math.max(kl.length,vl.length)*line+pad
        room(h)
        ctx.save();ctx.fillStyle='#f6f4ec';ctx.fillRect(left,y,col,h);ctx.strokeStyle='#cfc9b6';ctx.lineWidth=1.5;ctx.strokeRect(left,y,width,h);ctx.beginPath();ctx.moveTo(left+col,y);ctx.lineTo(left+col,y+h);ctx.stroke();ctx.restore()
        ctx.font=font(true);kl.forEach((l,j)=>ctx.fillText(l,left+pad,y+pad/2+j*line+4))
        ctx.font=font();vl.forEach((l,j)=>ctx.fillText(l,left+col+pad,y+pad/2+j*line+4))
        y+=h
      }
      y+=line*.35;continue
    }
    const num=raw.match(/^(\d+)\.\s+(.*)$/)
    const bold=first||isSubject(raw)||isHeading(raw)
    ctx.font=font(bold,first?size+3:size)
    const indent=num?44:0
    const parts=wrapLines(ctx,num?num[2]:raw,width-indent)
    parts.forEach((l,j)=>{room(line);if(num&&!j)ctx.fillText(num[1]+'.',left,y);ctx.fillText(l,left+indent,y);y+=line})
    if(num)y+=line*.15
    first=false
  }
  pages.forEach((c,n)=>{const x=c.getContext('2d');x.font=`18px ${family}`;x.fillStyle='#888';x.textAlign='right';x.fillText((n+1)+' / '+pages.length,A4.w-A4.margin,A4.h-A4.margin/1.6)})
  return pages
}
function pdfFromJpegs(images){
  const enc=new TextEncoder(),parts=[],offsets=[];let length=0
  const add=chunk=>{const b=typeof chunk==='string'?enc.encode(chunk):chunk;parts.push(b);length+=b.length}
  const object=(n,body,stream)=>{offsets[n]=length;add(`${n} 0 obj\n${body}\n`);if(stream){add('stream\n');add(stream);add('\nendstream\n')}add('endobj\n')}
  const W=595.28,H=841.89,n=images.length,kids=images.map((_,i)=>`${3+i*3} 0 R`).join(' ')
  add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')
  object(1,'<< /Type /Catalog /Pages 2 0 R >>')
  object(2,`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`)
  images.forEach((img,i)=>{
    const page=3+i*3,content=page+1,image=page+2
    const draw=enc.encode(`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`)
    object(page,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${image} 0 R >> >> /Contents ${content} 0 R >>`)
    object(content,`<< /Length ${draw.length} >>`,draw)
    object(image,`<< /Type /XObject /Subtype /Image /Width ${A4.w} /Height ${A4.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>`,img)
  })
  const total=3+n*3,xref=length
  add(`xref\n0 ${total}\n0000000000 65535 f \n`+offsets.slice(1,total).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join(''))
  add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`)
  return new Blob(parts,{type:'application/pdf'})
}
async function letterPdf(text){
  const pages=await letterPages(text)
  const jpegs=await Promise.all(pages.map(c=>new Promise(done=>c.toBlob(b=>b.arrayBuffer().then(buf=>done(new Uint8Array(buf))),'image/jpeg',.9))))
  return pdfFromJpegs(jpegs)
}
const pdfName=()=>'ClaimBack-'+(s===11?'ombudsman':'appeal')+'-'+root.lang+'.pdf'
function fileDownload(blob,name){const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),4000)}
async function savePdf(text,button){
  const label=button?.innerHTML
  if(button){button.disabled=true;button.textContent=L('Making PDF…|PDF बन रहा है…|PDF তৈরি হচ্ছে…')}
  try{fileDownload(await letterPdf(text),pdfName())}
  finally{if(button){button.disabled=false;button.innerHTML=label}}
}
// Phones get the system share sheet with the PDF attached, where WhatsApp is one of the choices.
// Elsewhere, WhatsApp opens with the letter as text.
async function shareWhatsApp(text,button){
  if(navigator.canShare&&matchMedia('(pointer: coarse)').matches){
    try{
      const file=new File([await letterPdf(text)],pdfName(),{type:'application/pdf'})
      if(navigator.canShare({files:[file]})){await navigator.share({files:[file],title:L('Appeal letter|अपील पत्र|আবেদনপত্র')});return}
    }catch(e){if(e.name==='AbortError')return}
  }
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener')
}
