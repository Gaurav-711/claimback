let lastY=0,guideTimer=0,portraitDraw=()=>{}
let $$act=k=>$(`[data-act="${k}"]`)
// The home pictures move on by themselves every 3 seconds. Any manual change starts the 3 seconds again.
// They wait while the page is out of view, a popup is open, a finger is on the picture, the mouse is over
// the two buttons (which change with the picture) or the keyboard is in use there, and never move for
// people who asked their device for less motion.
const SLIDE_MS=3000
let slideTimer=0,heroTouched=false
const slidesMayMove=()=>s===0&&!reduce&&!document.hidden&&!dlg.open&&!heroTouched&&scrollY<innerHeight*.6&&!$('.hero :focus-visible')&&!(matchMedia('(hover: hover)').matches&&$('.heroBtns:hover'))
function queueSlide(){clearTimeout(slideTimer);slideTimer=setTimeout(()=>slidesMayMove()?switchSlide(slide+1,true):queueSlide(),SLIDE_MS)}
// The automatic change: the old picture slides out to the left while the next one follows it in from the
// right, and the text leaves and arrives the same way. A manual change in the middle ends it at once.
let slideMoves=[]
function glideSlide(n,before,after){
 const copy=$('.heroCopy'),move=(el,frames,duration,easing)=>{const m=el.animate(frames,{duration,easing,fill:'forwards'});slideMoves.push(m);return m}
 const curve='cubic-bezier(.6,.02,.2,1)'
 move(before,[{translate:'0 0',opacity:1},{translate:'-100% 0',opacity:1}],1100,curve)
 const arrive=move(after,[{translate:'100% 0',opacity:1,zIndex:1},{translate:'0 0',opacity:1,zIndex:1}],1100,curve)
 move(copy,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-48px)'}],340,'ease-in').onfinish=()=>{
  if(n!==slide||!copy.isConnected)return
  copy.innerHTML=heroText()
  move(copy,[{opacity:0,transform:'translateX(56px)'},{opacity:1,transform:'none'}],640,'cubic-bezier(.2,.7,.2,1)')
 }
 arrive.onfinish=endGlide
}
function endGlide(){for(const m of slideMoves.splice(0)){m.onfinish=null;m.cancel()}}
function switchSlide(n,auto=false){
 queueSlide()
 n=(n+pics.length)%pics.length;if(n===slide)return
 const before=$$('.photo')[slide],after=$$('.photo')[n];slide=n
 $$('.thumb').forEach((v,i)=>v.setAttribute('aria-pressed',slide===i))
 before.classList.remove('show');after.classList.add('show')
 $('.heroCopy').setAttribute('aria-live',auto?'off':'polite') // screen readers hear only manual changes
 endGlide()
 if(auto&&!reduce)return glideSlide(n,before,after)
 $('.heroCopy').innerHTML=heroText()
 if(reduce)return
 $('.heroCopy').animate([{opacity:.35,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
 let start=performance.now()
 if(innerWidth>=820){after.style.filter='url(#ripple)'
 const run=now=>{let t=Math.min(1,(now-start)/660);if(n!==slide||t>=1){after.style.filter='';return}$('#water').setAttribute('scale',42*(1-t)**2);requestAnimationFrame(run)};requestAnimationFrame(run)}
}
function pickCase(i){
 guide=(i+4)%4
 $$('.case').forEach((el,j)=>{const sel=guide===j
 el.classList.toggle('chosen',sel);el.querySelector('.cover').setAttribute('aria-pressed',sel);el.querySelector('.cardCopy').inert=!sel})
 $('#selectedCase').textContent=L(cases[guide][0]);$('#compare').innerHTML=compareContent()
}
function openStep(i,collapse=false){
 step=i;arrangeSheets(i,false)
 $$('.row').forEach((e,j)=>{const opened=!collapse&&j===step;e.classList.toggle('on',opened);e.querySelector('.rowbtn').setAttribute('aria-expanded',opened);e.querySelector('.fold').inert=!opened})
 $$('.stackbar button').forEach((e,j)=>e.setAttribute('aria-pressed',j===step))
}
function seek(v,slow=false){
 reveal=Number(v);let el=$('.compareCard');el.classList.toggle('ease',slow&&!reduce)
 el.style.setProperty('--reveal',reveal+'%');$('#compareSlider').value=reveal
}
function scrollToSection(which){if(s!==0)go(0);$('#'+which).scrollIntoView({behavior:reduce?'instant':'smooth'})}
document.addEventListener('scroll',()=>{
 if(s===5){$('header').classList.toggle('floating',scrollY>70);return}
 if(s!==0)return
 let y=window.scrollY,h=$('header')
 h.classList.toggle('floating',y>95);h.classList.toggle('hide',y>120&&y>lastY&&!h.matches(':focus-within'))
 lastY=y
 if(!reduce&&y<innerHeight*1.5)$('.backdrop').style.setProperty('--scroll',(y*.24)+'px')
},{passive:true})
function bindHome(){
 openStep(step);$$act('layers').setAttribute('aria-pressed',false);pickCase(guide)
 swipe($('.hero'),d=>switchSlide(slide+d));swipe($('.strip'),d=>pickCase(guide+d))
 const hero=$('.hero')
 wheelSlides(hero)
 heroTouched=false
 hero.addEventListener('touchstart',()=>{heroTouched=true},{passive:true})
 for(const end of ['touchend','touchcancel'])hero.addEventListener(end,e=>{heroTouched=e.touches.length>0;queueSlide()},{passive:true})
 queueSlide()
 hero.onpointermove=e=>{if(reduce||e.pointerType==='touch')return;hero.style.setProperty('--mx',(e.clientX/innerWidth-.5)*-13+'px');hero.style.setProperty('--my',(e.clientY/innerHeight-.5)*-11+'px')}
 $('.stackspace').onpointermove=e=>{if(reduce||e.pointerType==='touch')return;let b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',((e.clientX-b.x)/b.width-.5)*24+'deg')}
 $('.stackspace').onpointerleave=e=>e.currentTarget.style.setProperty('--tilt','0deg')
 $$('.case').forEach((c,i)=>{
 c.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>800){clearTimeout(guideTimer);guideTimer=setTimeout(()=>{if(c.matches(':hover')&&c.isConnected)pickCase(i)},270)}}
 c.onpointerleave=()=>clearTimeout(guideTimer)
 })
 if(!reduce&&'IntersectionObserver'in window){
 let obs=new IntersectionObserver(rows=>{for(const r of rows)if(r.isIntersecting){obs.unobserve(r.target);r.target.animate([{opacity:.2,transform:'translateY(32px)'},{opacity:1,transform:'translateY(0)'}],{duration:750,easing:'cubic-bezier(.18,.6,.25,1)'})}},{threshold:.05})
 $$('.block,footer').forEach(e=>obs.observe(e))
 }
 prepareCanvas()
}
function prepareCanvas(){
 const cv=$('#portrait'),img=$('.photo[data-scene=family] .daylight'),ctx=cv.getContext('2d')
 const w=cv.width=780,h=cv.height=530, pointer={x:-200,y:-200}
 let dots=[],started=0,request=0
 const refresh=()=>{
  if(!cv.isConnected||!img.naturalWidth)return
  ctx.drawImage(img,img.naturalWidth*.37,0,img.naturalWidth*.63,img.naturalHeight,w*.04,-21,w*.98,h+72)
  let px=ctx.getImageData(0,0,w,h).data
  for(let y=4;y<h;y+=7)for(let x=4;x<w;x+=7){
    let offset=(w*y+x)*4, brightness=(px[offset]*.5+px[offset+1]*.35+px[offset+2]*.15)/255
    if(brightness>.08)dots.push({x,y,brightness,dir:Math.random()*6.28,len:Math.random()*114+12,offset:Math.random()*.27})
  }
  portraitDraw=animate;animate(false)
 }
 function animate(explode=true){started=performance.now()-(explode&&!reduce?0:1400);cancelAnimationFrame(request);draw(performance.now())}
 function draw(time){
   request=0;if(!cv.isConnected)return
   ctx.clearRect(0,0,w,h)
   let k=(time-started)/900
   ctx.fillStyle='#ffda79'
   for(let p of dots){
     let dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy)||1,z=(Math.max(0,1-d/116)**2)*95
     let f=Math.max(0,1-k+p.offset)**3*p.len
     let x=p.x+Math.cos(p.dir)*f+z*dx/d,y=p.y+Math.sin(p.dir)*f+z*dy/d
     ctx.globalAlpha=Math.min(1,p.brightness*1.6)
     {let size=p.brightness*6.5+.45;ctx.fillRect(x-size/2,y-size/2,size,size)}
   }
   ctx.globalAlpha=1
   if(k<1.3&&!reduce)request=requestAnimationFrame(draw)
 }
 // Mouse: the hole follows the pointer. Touch: it follows the finger while it presses, and closes as soon as it lifts.
 // touch-action (in CSS) keeps vertical scrolling working over the picture.
 let release=0
 const follow=e=>{if(reduce)return;clearTimeout(release);let b=cv.getBoundingClientRect();pointer.x=(e.clientX-b.x)*w/b.width;pointer.y=(e.clientY-b.y)*h/b.height;if(!request)request=requestAnimationFrame(draw)}
 const leave=(delay=0)=>{clearTimeout(release);release=setTimeout(()=>{pointer.x=-200;pointer.y=-200;if(!request)request=requestAnimationFrame(draw)},delay)}
 cv.onpointerdown=e=>{if(e.pointerType!=='mouse')follow(e)}
 cv.onpointermove=follow
 cv.onpointerleave=()=>leave()
 cv.onpointerup=e=>{if(e.pointerType!=='mouse')leave()}
 cv.addEventListener('touchmove',e=>{if(reduce||e.touches.length!==1)return;const t=e.touches[0];follow({clientX:t.clientX,clientY:t.clientY})},{passive:true})
 cv.addEventListener('touchend',()=>leave(),{passive:true})
 cv.addEventListener('touchcancel',()=>leave(),{passive:true})
 cv.onclick=()=>animate()
 if(img.complete)refresh();else img.addEventListener('load',refresh,{once:true})
}
function closeLang(){let e=$('.popover');if(e){e.hidden=true;$$act('langs').setAttribute('aria-expanded',false)}}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLang()
 if(e.target.id==='compareSlider'&&['ArrowRight','ArrowUp','ArrowDown','ArrowLeft'].includes(e.key)){e.preventDefault();return seek(Math.max(0,Math.min(100,reveal+(['ArrowLeft','ArrowDown'].includes(e.key)?-50:50))),true)}
 if(!s&&!dlg.open&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&['ArrowRight','ArrowLeft'].includes(e.key)){
 let d=e.key==='ArrowRight'?1:-1;if(e.target.closest('.strip'))pickCase(guide+d);else if(scrollY<innerHeight*.6)switchSlide(slide+d)
 }})
document.addEventListener('pointermove',e=>{let el=e.target.closest('.cta,.primary');if(el&&!reduce){let b=el.getBoundingClientRect();el.style.setProperty('--x',e.clientX-b.x+'px');el.style.setProperty('--y',e.clientY-b.y+'px')}})
document.addEventListener('change',e=>{
 if(e.target.id==='compareSlider')seek(reveal<25?0:reveal>75?100:50,true)
 if(e.target.id==='agree'){consent=e.target.checked;$$act('read').disabled=!(consent&&files[0])}
 if(e.target.name==='answer'){answers[qi]=+e.target.value;$$act('continue').disabled=false}
 if(e.target.id==='sentDate'||e.target.id==='replyDate'){const d=e.target.valueAsDate;if(d&&myCase()){const ms=d.getTime()+d.getTimezoneOffset()*6e4+12*36e5;storeCase(e.target.id==='sentDate'?{sentOn:ms}:{repliedOn:ms});go(5,true)}return}
 if(e.target.id==='reason'){guide=+e.target.value;pickCase(guide);$('#reason').focus({preventScroll:true})}
})
document.addEventListener('input',e=>{
 if(e.target.id==='compareSlider')seek(e.target.value)
 if(e.target.id==='letterBody'){if(s===11)saveOmbudsman(e.target.value);else{draftCache.set(draftKey(),e.target.value);saveLetter(e.target.value)}syncBlanks()}
 if(e.target.closest('#figures')){
  if(e.target.closest('.field')){details[e.target.name]=e.target.value;return}
  amounts=Array.from($$('.money:not(.field) input'),e=>e.value);let hint=$('#gap')
  let invalid=amounts[0]!==''&&Number(amounts[1])>Number(amounts[0])
  hint.hidden=!invalid&&!gapText();hint.textContent=invalid?L('Amount paid exceeds the claim. Check both numbers.|भुगतान दावे से अधिक है। दोनों रकम जाँचें।|পাওয়া টাকা দাবির চেয়ে বেশি। অঙ্কগুলি দেখুন।'):gapText()
  syncCreate()
 }
})
document.addEventListener('submit',e=>{if(e.target.id==='feedback'){e.preventDefault();sendFeedback(e.target);return}if(e.target.id==='figures'){e.preventDefault();if(!policyRun&&!paidTooMuch()){saveDraftCase();go(9)}}})
// Items picked from the menu lead back to the menu: closing their popup, or going back from their first page.
let menuReturn=null
function backToMenu(r){if(menuReturn!==r)return;menuReturn=null;menu()}
dlg.addEventListener('close',()=>{if(dlg.open||!menuReturn?.modal)return;const r=menuReturn;if(s===r.page)backToMenu(r);else menuReturn=null})
function currentLetter(){if(s===9||s===11)return getDraft();if(myCase()){loadCase();return draftCache.get(draftKey())??myText()}return letterText()}
document.addEventListener('click',async e=>{
 if(!e.target.closest('.switcher'))closeLang()
 if(e.target===dlg&&!e.target.closest('button')){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();return}
 const el=e.target.closest('[data-act]');if(!el)return;let v=el.dataset.act,idx=Number(v.slice(-1))
 const pickedFromMenu=dlg.open&&dlg.classList.contains('menuSheet')&&dlg.contains(el)&&v!=='close'
 if(dlg.open)dlg.close()
 if(pickedFromMenu){const entry={sample:1,start:7,track:5}[v];menuReturn=entry||v==='contacts'||v==='privacy'||v==='feedback'||(v==='install'&&!installEvent)?{page:s,y:scrollY,entry:entry??-1,modal:!entry}:null}
 if(/^lang\d$/.test(v)){
  if(lang===idx){closeLang();return}
  lang=idx;go(s,true);return}
 if(v.startsWith('slide'))return switchSlide(idx)
 if(v==='layers')return arrangeSheets(step,!$('.stackspace').classList.contains('spread'))
 if(v.startsWith('step')){
  return openStep(idx,el.classList.contains('rowbtn')&&el.getAttribute('aria-expanded')==='true')
 }
 if(v.startsWith('case'))return pickCase(isNaN(idx)?guide+(v==='caseNext'?1:-1):idx)
 if(v.startsWith('pick')){draftReason=idx;return go(8)}
 if(v.startsWith('file')){files[idx]=!files[idx];const expanded=$('details').open;go(1,true);$('details').open=expanded;$$act(v).focus({preventScroll:true});return}
 if(v==='mycase'){setActive(el.dataset.id);loadCase(myCase());go(5,true);return}
 if(v.startsWith('out')){if(s===5&&myCase())storeCase({stage:2,outcome:idx,repliedOn:Date.now()});else{stage=2;outcome=idx}go(5,true);return}
 switch(v){
 case 'theme':toggleTheme();break
 case 'langs':$('.popover').hidden=!$('.popover').hidden;el.setAttribute('aria-expanded',!$('.popover').hidden);break
 case 'menu':menu();break
 case 'install':installApp();break
 case 'installLater':installLater();break
 case 'home':menuReturn=null;go(0);break
 case 'guide':case 'faq':case 'how':case 'compare':scrollToSection(v);break
 case 'prev':case 'next':switchSlide(slide+(v==='next'?1:-1));break
 case 'before':case 'half':case 'after':seek(v==='before'?0:v==='after'?100:50,true);break
 case 'start':newDraft();go(7);break
 case 'calendar':saveCalendar();break
 case 'remindWhatsapp':case 'remindEmail':remindMe(v);break
 case 'omb':loadCase(myCase());go(11);break
 case 'feedback':openFeedback();break
 case 'dueCase':loadCase(readStore().cases[el.dataset.id]);openTracker();break
 case 'useIssue':newDraft();draftReason=guide;go(8);break
 case 'gap':newDraft();draftReason=3;go(8);break
 case 'unclear':if(s!==7)newDraft();draftReason=4;go(8);break
 case 'saveTxt':saveTxt();break
 case 'resume':case 'edit':if(el.dataset.id)setActive(el.dataset.id);loadCase(myCase());go(9);break
 case 'copy':try{await navigator.clipboard.writeText(getDraft());el.textContent=L('Copied|कॉपी हो गया|কপি হয়েছে')}catch{$('#letterBody').select();el.textContent=L('Select and copy|चुनकर कॉपी करें|বেছে কপি করুন')}break
 case 'print':if(s===9||s===11)checkBlanks(getDraft(),()=>{$('#printLetter').textContent=getDraft();window.print()});else window.print();break
 case 'blankFix':if(s===5){loadCase(myCase());go(9)}showBlank();break
 case 'blankGo':{const run=afterBlanks;afterBlanks=null;run?.();break}
 case 'sample':files[0]=true;go(1);break
 case 'back':if(s===5)return closeTracker();if(s===11){history.replaceState({claimTracker:true},'','#track');go(5);break}if(menuReturn&&!menuReturn.modal&&s===menuReturn.entry){const r=menuReturn;go(r.page);window.scrollTo({top:r.y,behavior:'instant'});backToMenu(r);break}if(s===3&&qi>0){qi--;go(3)}else go([0,0,1,2,2,0,1,0,7,8,7][s]);break
 case 'track':return s===5?closeTracker():openTracker()
 case 'privacy':modal(priv(),'<p>'+t('If you choose Read my letter for me, the files you add are sent over an encrypted connection to Gemini, an AI service made by Google, which reads them. ClaimBack does not store your files or keep a copy on its server, and they are cleared from this page when the reading finishes. Google does not use them to improve its products, and keeps them only for a limited time to detect misuse. Only the facts found, such as the insurer, numbers, amounts, the reason and policy clauses, are kept, in this browser. The sample uses fictional documents. When you create your own draft, the claim details, amounts, letter and progress are saved only in this browser on this device, so you can return to them. Your drafts are not sent to ClaimBack. Delete them any time from the case tracker. Copies you download or put on the clipboard stay on your device. Reminders are made on your device: your calendar, WhatsApp or email app opens with the dates, and ClaimBack never gets your number or email address. If you answer Did your appeal work?, only your two answers, the type of rejection and the page language are sent. We add them to a count and keep no name, claim or letter with them. If you send a message from the Contact page, we save only the message, its topic, the page language and the date in private storage, and delete them automatically after 60 days. We count page visits with Vercel Web Analytics, which uses no cookies and never sees what you type or save. To open without internet, your browser keeps a copy of this site’s own pages and pictures on your device, never the files you upload.','अगर आप मेरा पत्र पढ़कर भरें चुनते हैं, तो आपकी फ़ाइलें एन्क्रिप्टेड कनेक्शन से Google की AI सेवा Gemini को भेजी जाती हैं, जो इन्हें पढ़ती है। ClaimBack आपकी फ़ाइलें नहीं रखता, अपने सर्वर पर कॉपी नहीं रखता, और पढ़ाई पूरी होते ही ये इस पेज से हटा दी जाती हैं। Google इनका इस्तेमाल अपने उत्पाद सुधारने के लिए नहीं करता, और दुरुपयोग पकड़ने के लिए इन्हें सीमित समय तक ही रखता है। सिर्फ़ मिली जानकारी, जैसे बीमा कंपनी, नंबर, रकम, वजह और पॉलिसी की शर्तें, इसी ब्राउज़र में रखी जाती है। नमूने में केवल काल्पनिक दस्तावेज़ हैं। अपना मसौदा बनाने पर दावे की जानकारी, रकम, पत्र और प्रगति सिर्फ़ इसी डिवाइस के ब्राउज़र में सहेजी जाती है ताकि आप लौट सकें। आपके मसौदे ClaimBack को नहीं भेजे जाते। मामला देखें पेज से इसे कभी भी हटा सकते हैं। डाउनलोड और कॉपी आपके डिवाइस पर रहती हैं। रिमाइंडर आपके डिवाइस पर ही बनते हैं: आपका कैलेंडर, WhatsApp या ईमेल ऐप तारीख़ों के साथ खुलता है, और आपका नंबर या ईमेल पता ClaimBack को कभी नहीं मिलता। क्या आपकी अपील सफल हुई? का जवाब देने पर सिर्फ़ आपके दो जवाब, अस्वीकृति का प्रकार और पेज की भाषा भेजी जाती है। हम इन्हें कुल गिनती में जोड़ते हैं, और साथ में नाम, दावा या पत्र नहीं रखते। संपर्क पेज से संदेश भेजने पर हम सिर्फ़ संदेश, उसका विषय, पेज की भाषा और तारीख़ निजी स्टोरेज में रखते हैं, और 60 दिन बाद ये अपने आप मिट जाते हैं। हम Vercel Web Analytics से सिर्फ़ पेज विज़िट गिनते हैं। यह कुकी इस्तेमाल नहीं करता और आपकी लिखी या सहेजी जानकारी नहीं देखता। बिना इंटरनेट खुलने के लिए आपका ब्राउज़र इस साइट के पेज और तस्वीरों की कॉपी आपके डिवाइस पर रखता है, आपकी अपलोड की फ़ाइलों की कभी नहीं।','আমার চিঠি পড়ে দিন বেছে নিলে আপনার ফাইলগুলি এনক্রিপ্টেড সংযোগে Google-এর AI পরিষেবা Gemini-তে পাঠানো হয়, যা সেগুলি পড়ে। ClaimBack আপনার ফাইল রাখে না, সার্ভারে কপি রাখে না, এবং পড়া শেষ হলেই এই পেজ থেকে মুছে যায়। Google এগুলি তার পরিষেবা উন্নত করতে ব্যবহার করে না, এবং অপব্যবহার ধরতে শুধু সীমিত সময় রাখে। শুধু পাওয়া তথ্য, যেমন বিমা সংস্থা, নম্বর, অঙ্ক, কারণ ও পলিসির ধারা, এই ব্রাউজারে থাকে। নমুনায় শুধু কাল্পনিক নথি আছে। নিজের খসড়া তৈরি করলে দাবির তথ্য, অঙ্ক, চিঠি ও অগ্রগতি শুধু এই ডিভাইসের ব্রাউজারে সেভ থাকে, যাতে পরে ফিরে আসতে পারেন। আপনার খসড়া ClaimBack-এ পাঠানো হয় না। দাবির অবস্থা পেজ থেকে যেকোনো সময় মুছতে পারেন। ডাউনলোড ও কপি আপনার ডিভাইসে থাকে। রিমাইন্ডার আপনার ডিভাইসেই তৈরি হয়: আপনার ক্যালেন্ডার, WhatsApp বা ইমেল অ্যাপ তারিখসহ খোলে, আর আপনার নম্বর বা ইমেল ঠিকানা ClaimBack কখনও পায় না। আপনার আবেদন কি কাজে লেগেছে? প্রশ্নের উত্তর দিলে শুধু আপনার দুটি উত্তর, বাতিলের ধরন ও পেজের ভাষা পাঠানো হয়। আমরা সেগুলি মোট গণনায় যোগ করি, সঙ্গে নাম, দাবি বা চিঠি রাখি না। যোগাযোগ পেজ থেকে বার্তা পাঠালে আমরা শুধু বার্তা, তার বিষয়, পেজের ভাষা ও তারিখ ব্যক্তিগত স্টোরেজে রাখি, এবং 60 দিন পরে এগুলি নিজে থেকেই মুছে যায়। আমরা Vercel Web Analytics দিয়ে শুধু পেজ ভিজিট গুনি। এটি কুকি ব্যবহার করে না এবং আপনি যা লেখেন বা সেভ করেন তা দেখে না। ইন্টারনেট ছাড়া খোলার জন্য আপনার ব্রাউজার এই সাইটের পেজ ও ছবির কপি আপনার ডিভাইসে রাখে, আপনার আপলোড করা ফাইলের কখনও নয়।')+'</p><h3>'+t('Trying the sample','नमूना देखें','নমুনা দেখুন')+'</h3>'+li(items()));break
case 'docs':go(1);break
case 'read':go(2);break
case 'blur':go(6);break
case 'quiz':qi=0;go(3);break
case 'continue':if(qi<4){qi++;go(3)}else go(2);break
case 'letter':go(4);break
case 'download':if(s===5&&myCase()){const text=currentLetter();checkBlanks(text,()=>savePdf(text,el))}else download();break
case 'pdf':{const text=currentLetter();checkBlanks(text,()=>savePdf(text,el));break}
case 'whatsapp':{const text=currentLetter();checkBlanks(text,()=>shareWhatsApp(text,el));break}
case 'contacts':openContacts(s===9||(s===5&&myCase())?currentLetter():'');break
case 'sent':if(dlg.open)dlg.close();if(myCase())storeCase({stage:1,sentOn:Date.now()});else stage=1;go(5,true);break
case 'reset':if(myCase())storeCase({stage:1,outcome:-1,repliedOn:null});else{stage=0;outcome=-1}go(5,true);break
case 'delete':if(myCase()){modal(t('Delete your saved case?','सहेजा मामला हटाएँ?','সেভ করা দাবি মুছবেন?'),'<p>'+t('This removes your draft letter, claim details and progress from this browser. Letters you downloaded are not affected.','इससे आपका मसौदा, दावे की जानकारी और प्रगति इस ब्राउज़र से हट जाएगी। डाउनलोड किए पत्र पर असर नहीं होगा।','এতে আপনার খসড়া, দাবির তথ্য ও অগ্রগতি এই ব্রাউজার থেকে মুছে যাবে। ডাউনলোড করা চিঠি থেকে যাবে।')+'</p><div class="buttons flex">'+a('forget',t('Delete','हटाएँ','মুছুন'))+a('close',t('Cancel','रद्द करें','বাতিল'))+'</div>');break}
modal(t('Clear the sample?','नमूना हटाएँ?','নমুনা মুছবেন?'),'<p>'+t('This resets the preview and its sample answers.','इससे नमूने के सभी जवाब हट जाएँगे।','প্রিভিউয়ের নমুনা উত্তরগুলো মুছে যাবে।')+'</p><div class="buttons flex">'+a('clear',t('Clear sample','हटाएँ','মুছুন'))+a('close',t('Cancel','रद्द करें','বাতিল'))+'</div>');break
case 'clear':returnView=null;stage=1;outcome=-1;answers=[];qi=0;files=[false,false,false];consent=false;dlg.close();go(0);break
case 'forget':forgetCase();draftCache.clear();newDraft();dlg.close();if(myCase()){loadCase(myCase());go(5,true)}else{returnView=null;go(0)}break
case 'close':dlg.close();break
 }
})
if(location.hash==='#track')openTracker(false)
else if(location.hash==='#start')addEventListener('DOMContentLoaded',()=>{history.replaceState(null,'',location.pathname+location.search);newDraft();go(7)}) // after ai.js has loaded
else go(0)
