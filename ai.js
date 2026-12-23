// Reading the user's own documents. The files go to /api/read, which passes them to Google Gemini
// and returns the facts it finds. Files are kept in this tab's memory only until the reading finishes.
const aiFiles={letter:[],policy:[]}
let aiConsent=false,aiBusy=false,aiStatus='',aiError=''
const AI_LIMIT=4300000 // base64 characters per request, under Vercel's 4.5 MB body limit
const aiText={
 not_configured:'Document reading is not switched on yet. Please fill in the form yourself for now.|दस्तावेज़ पढ़ने की सुविधा अभी चालू नहीं है। अभी फ़ॉर्म खुद भरें।|নথি পড়ার সুবিধা এখনও চালু হয়নি। আপাতত ফর্মটি নিজে পূরণ করুন।',
 busy:'Too many people are using this right now. Please try again in a few minutes.|अभी बहुत लोग इसका इस्तेमाल कर रहे हैं। कुछ मिनट बाद फिर कोशिश करें।|এখন অনেকে এটি ব্যবহার করছেন। কয়েক মিনিট পরে আবার চেষ্টা করুন।',
 too_large:'These files are too large to send together. Use photos of only the pages you need, or a smaller PDF.|फ़ाइलें बहुत बड़ी हैं। सिर्फ़ ज़रूरी पन्नों की फ़ोटो या छोटी PDF लगाएँ।|ফাইলগুলি খুব বড়। শুধু দরকারি পাতার ছবি বা ছোট PDF দিন।',
 unreadable:'We could not open this file. If the PDF has a password, remove it or take photos of the pages instead.|यह फ़ाइल खुल नहीं पाई। PDF पर पासवर्ड हो तो हटाएँ, या पन्नों की फ़ोटो लगाएँ।|ফাইলটি খোলা যায়নি। PDF-এ পাসওয়ার্ড থাকলে সরান, বা পাতার ছবি দিন।',
 declined:'We could not read this document. Please fill in the form yourself.|यह दस्तावेज़ पढ़ा नहीं जा सका। कृपया फ़ॉर्म खुद भरें।|নথিটি পড়া যায়নি। অনুগ্রহ করে ফর্মটি নিজে পূরণ করুন।',
 failed:'Something went wrong while reading. Please try again, or fill in the form yourself.|पढ़ते समय कुछ गड़बड़ हुई। फिर कोशिश करें या फ़ॉर्म खुद भरें।|পড়ার সময় সমস্যা হয়েছে। আবার চেষ্টা করুন বা ফর্মটি নিজে পূরণ করুন।',
 network:'No connection. Check your internet and try again.|इंटरनेट कनेक्शन नहीं है। जाँचकर फिर कोशिश करें।|ইন্টারনেট সংযোগ নেই। দেখে আবার চেষ্টা করুন।',
 type:'Please choose a PDF or a photo (JPG, PNG or WEBP).|कृपया PDF या फ़ोटो (JPG, PNG, WEBP) चुनें।|অনুগ্রহ করে PDF বা ছবি (JPG, PNG, WEBP) বেছে নিন।'
}
aiText.incomplete=aiText.failed;aiText.origin=aiText.failed;aiText.bad_request=aiText.failed
const aiConsentItems=()=>[
 L('My files will be sent securely to Gemini, an AI service made by Google, so it can read them. ClaimBack does not store the files: they are deleted from this page as soon as the reading finishes.|मेरी फ़ाइलें सुरक्षित रूप से Gemini को भेजी जाएँगी, जो Google की AI सेवा है, ताकि वह इन्हें पढ़ सके। ClaimBack फ़ाइलें नहीं रखता: पढ़ाई पूरी होते ही ये इस पेज से हटा दी जाती हैं।|আমার ফাইলগুলি নিরাপদে Gemini-তে পাঠানো হবে, যা Google-এর একটি AI পরিষেবা, যাতে সেটি পড়তে পারে। ClaimBack ফাইল রাখে না: পড়া শেষ হলেই এই পেজ থেকে মুছে যায়।'),
 L('These documents contain health information. I am the policyholder, or I have their permission to share them.|इन दस्तावेज़ों में स्वास्थ्य की जानकारी है। मैं पॉलिसीधारक हूँ, या मेरे पास उनकी अनुमति है।|এই নথিতে স্বাস্থ্যের তথ্য আছে। আমি পলিসিধারী, অথবা তাঁর অনুমতি নিয়েছি।'),
 L('AI can make mistakes. I will check every detail before I send my appeal.|AI से गलती हो सकती है। अपील भेजने से पहले हर जानकारी जाँचना मेरी ज़िम्मेदारी है।|AI ভুল করতে পারে। আবেদন পাঠানোর আগে আমি প্রতিটি তথ্য মিলিয়ে নেব।')
]
const aiKB=n=>n>=1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB'
function aiSlot(slot){
 const list=aiFiles[slot],letterSlot=slot==='letter'
 const title=letterSlot?L('Letter from your insurer|बीमा कंपनी का पत्र|বিমা সংস্থার চিঠি'):L('Your policy document (optional)|आपकी पॉलिसी (वैकल्पिक)|আপনার পলিসি (ঐচ্ছিক)')
 const hint=letterSlot?L('The rejection or settlement letter. Add every page.|अस्वीकृति या भुगतान का पत्र। सभी पन्ने जोड़ें।|বাতিল বা নিষ্পত্তির চিঠি। সব পাতা যোগ করুন।'):L('The policy wording. We look for clauses that support your appeal and quote them in your letter.|पॉलिसी की शर्तें। हम आपकी अपील के पक्ष वाली शर्तें खोजकर पत्र में लिखेंगे।|পলিসির শর্তাবলি। আপনার পক্ষে থাকা ধারাগুলি খুঁজে চিঠিতে উল্লেখ করব।')
 return `<div class="aiSlot"><input type="file" id="aiInput-${slot}" data-slot="${slot}" accept="application/pdf,image/jpeg,image/png,image/webp,image/*" multiple hidden>
 ${a('aiPick',`<span class="tile">${icon(list.length?'ok':'up')}</span><span>${title}<small>${hint}</small></span><span class="flex teal">${icon('add')}</span>`,'file'+(letterSlot&&!list.length?' load':''),`data-slot="${slot}" aria-pressed="${!!list.length}"`)}
 ${list.length?`<ul class="aiList">${list.map((f,i)=>`<li><span>${icon('doc',17)} ${esc(f.name)} <small>${aiKB(f.data.length*.75)}</small></span>${a('aiDrop',icon('trash',17),'aiDrop',`data-slot="${slot}" data-i="${i}" aria-label="${L('Remove|हटाएँ|সরান')} ${esc(f.name)}"`)}</li>`).join('')}</ul>`:''}</div>`
}
function aiUpload(){return frame(0,L('Let ClaimBack read your letter|ClaimBack को आपका पत्र पढ़ने दें|ClaimBack-কে আপনার চিঠি পড়তে দিন'),L('Add a photo or PDF of the letter. We find the insurer, claim number, amounts and the reason, and fill in the form for you to check.|पत्र की फ़ोटो या PDF जोड़ें। हम बीमा कंपनी, दावा संख्या, रकम और वजह खोजकर फ़ॉर्म भर देंगे, जिसे आप जाँच लें।|চিঠির ছবি বা PDF দিন। আমরা বিমা সংস্থা, দাবি নম্বর, টাকার অঙ্ক ও কারণ খুঁজে ফর্মটি পূরণ করে দেব, আপনি মিলিয়ে নেবেন।'),
 aiSlot('letter')+aiSlot('policy')+`<div class="fine">PDF, JPG, PNG, WEBP · ${L('Photos are made smaller before sending|फ़ोटो भेजने से पहले छोटी की जाती हैं|পাঠানোর আগে ছবি ছোট করা হয়')}</div>
 <div class="panel"><label class="check flex"><input type="checkbox" id="aiAgree" ${aiConsent?'checked':''}><span><b>${L('Before you upload|अपलोड से पहले|আপলোডের আগে')}</b>${li(aiConsentItems())}</span></label></div>
 <div class="notice aiStatus" role="status" ${aiStatus||aiError?'':'hidden'}>${aiError?`<b>${esc(aiError)}</b>`:`<span class="aiSpin" aria-hidden="true"></span>${esc(aiStatus)}`}</div>
 ${primary('aiRead',aiBusy?L('Reading…|पढ़ा जा रहा है…|পড়া হচ্ছে…'):L('Read my documents|मेरे दस्तावेज़ पढ़ें|আমার নথি পড়ুন'),aiBusy||!(aiConsent&&aiFiles.letter.length))}
 ${a('aiSkip',L('Skip and fill in the form myself|छोड़ें और फ़ॉर्म खुद भरें|বাদ দিন, ফর্ম নিজে পূরণ করব'),'link')}<p class="disclaimer">${disc()}</p>`)}
// Photos are redrawn at a sensible size as JPEG; PDFs are sent as they are.
function aiImage(file){return new Promise((ok,fail)=>{
 const url=URL.createObjectURL(file),img=new Image()
 img.onload=()=>{const max=2000,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight))
  const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale)
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url)
  ok(c.toDataURL('image/jpeg',.82).split(',')[1])}
 img.onerror=()=>{URL.revokeObjectURL(url);fail(new Error('type'))};img.src=url})}
function aiBase64(file){return new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>fail(r.error);r.readAsDataURL(file)})}
async function aiLoad(list,files){
 let error=''
 for(const file of list){
  const pdf=file.type==='application/pdf'||/\.pdf$/i.test(file.name)
  try{
   if(!pdf&&!file.type.startsWith('image/'))throw new Error('type')
   const data=pdf?await aiBase64(file):await aiImage(file)
   if(files.length<8)files.push({name:file.name||'file',type:pdf?'application/pdf':'image/jpeg',data})
  }catch{error='type'}
 }
 if(files.reduce((n,f)=>n+f.data.length,0)>AI_LIMIT)error='too_large'
 return {files,error}
}
async function aiAdd(slot,list){
 const {error}=await aiLoad(list,aiFiles[slot])
 aiError=error?L(aiText[error]):'';go(10,true)
}
async function aiPost(payload){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),200000)
 try{
  const res=await fetch('/api/read',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload),signal:ctl.signal})
  let data={};try{data=await res.json()}catch{}
  if(!res.ok||!data.result)throw new Error(data.error||(res.status===413?'too_large':'failed'))
  return data.result
 }catch(err){throw new Error(err.name==='AbortError'?'failed':err.message in aiText?err.message:'network')}
 finally{clearTimeout(timer)}
}
// When Google's AI is busy it usually answers a few seconds later, so ask again before giving up.
const aiWaits=[6000,18000]
async function aiPostRetry(payload,wanted,onRetry){
 const started=Date.now()
 for(let i=0;;i++){
  try{return await aiPost(payload)}
  catch(err){
   if(!['failed','busy','incomplete','network'].includes(err.message)||i>=aiWaits.length||Date.now()-started>90000||!wanted())throw err
   onRetry();await new Promise(ok=>setTimeout(ok,aiWaits[i]))
   if(!wanted())throw err
  }
 }
}
const aiCategory={missing_documents:0,waiting_period:1,room_rent:2,non_payables:3,other:4}
// The AI is asked for the site's own words, spelling and digits. This catches the slips it still makes.
function aiTidy(text){
 text=String(text||'')
 if(lang===2)text=text.replace(/বীমা/g,'বিমা').replace(/অপেক্ষ(?:মাণ|মান|াধীন) স/g,'অপেক্ষার স').replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d))
 return text.trim()
}
// The last day to appeal that the letter gives: a printed date, or a number of days from the letter's own date.
function aiAppealBy(found){
 const date=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');if(!m)return null;const d=new Date(+m[1],m[2]-1,+m[3],12);return d.getMonth()===m[2]-1?d:null}
 const printed=date(found.appeal_by_date);if(printed)return printed.getTime()
 const from=date(found.letter_date),days=Number(found.appeal_days)
 if(!from||!Number.isInteger(days)||days<1||days>366)return null
 from.setDate(from.getDate()+days);return from.getTime()
}
const aiAmount=v=>{const n=String(v||'').replace(/[^\d.]/g,'');return n&&isFinite(n)?String(Number(n)):''}
function aiShow(status,error=''){aiStatus=status;aiError=error;go(10,true)}
async function aiRead(){
 if(aiBusy)return
 for(const slot of ['letter','policy'])if(aiFiles[slot].reduce((n,f)=>n+f.data.length,0)>AI_LIMIT)return aiShow('',L(aiText.too_large))
 aiBusy=true;aiShow(L('Reading your letter. This can take up to a minute…|आपका पत्र पढ़ा जा रहा है। इसमें एक मिनट तक लग सकता है…|আপনার চিঠি পড়া হচ্ছে। এক মিনিট পর্যন্ত লাগতে পারে…'))
 let found
 try{found=await aiPostRetry({kind:'letter',lang,files:aiFiles.letter},()=>s===10,()=>aiShow(L(aiRetrying)))}
 catch(err){aiBusy=false;if(s!==10){aiStatus='';return}return aiShow('',L(aiText[err.message]||aiText.failed))}
 if(!found.readable){aiBusy=false;return aiShow('',(found.problem?found.problem+' ':'')+L('Try a clearer photo of every page, or fill in the form yourself.|हर पन्ने की साफ़ फ़ोटो लगाएँ, या फ़ॉर्म खुद भरें।|প্রতিটি পাতার স্পষ্ট ছবি দিন, বা ফর্মটি নিজে পূরণ করুন।'))}
 // Fill the form. The user checks every field on the next page.
 if(s!==10){aiBusy=false;return}
 draftReason=aiCategory[found.reason_category]??4
 const holder=found.policyholder_name||found.patient_name||''
 details=Object.assign(blankDetails(),{address:details.address,phone:details.phone,email:details.email},{insurer:found.insurer||'',claim:found.claim_number||'',policy:found.policy_number||'',groEmail:found.gro_email||'',groAddress:found.gro_address||'',name:holder||details.name,
  patient:found.patient_name&&found.patient_name!==holder?found.patient_name:'',hospital:found.hospital||'',admitted:found.admission_date||'',discharged:found.discharge_date||'',
  wording:(found.reason_quote||'').slice(0,400)})
 amounts=[aiAmount(found.claim_amount),aiAmount(found.amount_paid)]
 if(amounts[0]&&amounts[1]&&Number(amounts[1])>Number(amounts[0]))amounts[1]=''
 aiNote={appealBy:aiAppealBy(found),explanation:aiTidy(found.plain_explanation),documents:(found.documents_requested||[]).slice(0,8).map(aiTidy),policy:'',keyFact:'',enclosures:[]}
 cites=[]
 // Show the form straight away. The policy is checked in the background and its clauses appear above the form when ready.
 const note=aiNote
 policyRun=aiFiles.policy.length?{note,lang,files:aiFiles.policy,busy:false,retrying:false,error:'',problem:'',
  facts:{insurer:found.insurer,decision:found.decision,reason_quote:found.reason_quote,reason_category:found.reason_category,claim_amount:aiAmount(found.claim_amount),amount_paid:aiAmount(found.amount_paid)}}:null
 aiFiles.letter=[];aiFiles.policy=[];aiBusy=false;aiStatus='';aiError='';aiConsent=false
 const reading=policyRun&&readPolicy()
 if(s===10)go(8)
 return reading
}
// Reads the policy while the form is being checked. The letter cannot be created until this ends in
// clauses, or the user chooses to go on without the policy. The files stay in memory only until then.
async function readPolicy(){
 const run=policyRun;if(!run||run.busy)return
 const wanted=()=>policyRun===run&&aiNote===run.note
 Object.assign(run,{busy:true,retrying:false,error:'',problem:''});syncPolicy()
 try{
  const pol=await aiPostRetry({kind:'policy',lang:run.lang,files:run.files,facts:run.facts},wanted,()=>{run.retrying=true;syncPolicy()})
  if(!wanted())return
  if(!pol.readable){run.error='declined';run.problem=pol.problem||''}
  else{
   const note=run.note
   note.keyFact=aiTidy(pol.key_fact_sentence);note.enclosures=(pol.enclosures||[]).slice(0,6).map(x=>aiTidy(x).replace(/\s*।$/,''))
   if(!details.priorCover&&pol.prior_cover){details.priorCover=pol.prior_cover.slice(0,200);const f=$('#figures input[name=priorCover]');if(f&&!f.value)f.value=details.priorCover}
   cites=(pol.clauses||[]).slice(0,3).map(c=>({reference:c.reference||'',page:c.page||'',quote:c.quote||'',why:aiTidy(c.why_it_helps),sentence:aiTidy(c.letter_sentence),use:true}))
   note.policy=aiTidy([pol.summary,pol.caution].filter(Boolean).join(' '))
   policyRun=null
  }
 }catch(err){if(!wanted())return;run.error=err.message in aiText?err.message:'failed'}
 run.busy=false;syncPolicy()
}
function syncPolicy(){
 const panel=$('.aiPanel'),gate=$('#policyGate')
 if(panel)panel.outerHTML=aiPanel()
 if(gate)gate.innerHTML=policyGate()
 syncCreate()
}
const aiRetrying='The AI service is busy. Trying again in a few seconds…|AI सेवा अभी व्यस्त है। कुछ सेकंड में फिर कोशिश होगी…|AI পরিষেবা এখন ব্যস্ত। কয়েক সেকেন্ড পরে আবার চেষ্টা হবে…'
// Shown right above the create button, and in the panel at the top when the reading fails.
function policyGate(){
 if(!policyRun)return ''
 if(policyRun.busy)return `<p class="fine aiWait"><span class="aiSpin" aria-hidden="true"></span><span>${policyRun.retrying?L(aiRetrying):L('You can create your letter as soon as your policy has been checked. This can take a minute or two.|पॉलिसी की जाँच पूरी होते ही आप पत्र बना सकेंगे। इसमें एक-दो मिनट लग सकते हैं।|পলিসি দেখা শেষ হলেই চিঠি তৈরি করতে পারবেন। এক-দুই মিনিট লাগতে পারে।')}</span></p>`
 return policyFailed()
}
// Trying the same file again only helps when the service failed, not when the file itself is the problem.
function policyFailed(){
 const badFile=['declined','unreadable','too_large','type'].includes(policyRun.error)
 const why=badFile?policyRun.problem||L(aiText[policyRun.error==='declined'?'unreadable':policyRun.error]):policyRun.error==='network'?L(aiText.network):L('The AI service did not answer.|AI सेवा से जवाब नहीं मिला।|AI পরিষেবা থেকে উত্তর আসেনি।')
 return `<div class="notice policyFail"><p><b>${L('Your policy could not be read|आपकी पॉलिसी पढ़ी नहीं जा सकी|আপনার পলিসি পড়া যায়নি')}</b></p><p>${esc(why)} ${L('Without it, your letter will not quote the policy clauses that support you.|इसके बिना पत्र में आपके पक्ष वाली पॉलिसी की शर्तें नहीं होंगी।|এটি ছাড়া চিঠিতে আপনার পক্ষে থাকা পলিসির ধারাগুলি থাকবে না।')}</p><div class="buttons flex">${badFile?a('policyPick',L('Choose another file|दूसरी फ़ाइल चुनें|অন্য ফাইল বেছে নিন')):a('policyRetry',L('Try again|फिर कोशिश करें|আবার চেষ্টা করুন'))}${a('policySkip',L('Continue without the policy|पॉलिसी के बिना आगे बढ़ें|পলিসি ছাড়াই এগিয়ে যান'))}</div></div>`
}
function policyPick(){
 const run=policyRun,input=Object.assign(document.createElement('input'),{type:'file',multiple:true,accept:'application/pdf,image/*'})
 input.onchange=async()=>{
  const {files,error}=await aiLoad([...input.files],[])
  if(policyRun!==run||run.busy||!files.length&&!error)return
  if(error){run.error=error;run.problem='';return syncPolicy()}
  run.files=files;readPolicy()}
 input.click()
}
// Shown above the form after a reading: what the letter means, and the policy clauses found.
function aiPanel(){
 if(!aiNote)return ''
 const docs=aiNote.documents.length?`<p><b>${L('Documents they ask for|वे ये कागज़ माँग रहे हैं|তারা যে নথি চেয়েছে')}</b></p><ul>${aiNote.documents.map(d=>'<li>'+esc(d)+'</li>').join('')}</ul>`:''
 const clauses=cites.length?`<h3>${L('Clauses in your policy that may help|आपकी पॉलिसी की शर्तें जो मदद कर सकती हैं|আপনার পলিসির যে ধারাগুলি কাজে লাগতে পারে')}</h3><p class="fine">${L('Ticked clauses are quoted in your letter. Check each quote against your policy.|टिक की गई शर्तें पत्र में लिखी जाएँगी। हर उद्धरण अपनी पॉलिसी से मिलाएँ।|টিক দেওয়া ধারাগুলি চিঠিতে উল্লেখ হবে। প্রতিটি উদ্ধৃতি পলিসির সঙ্গে মিলিয়ে নিন।')}</p>${cites.map((c,i)=>`<label class="check flex aiCite"><input type="checkbox" data-cite="${i}" ${c.use?'checked':''}><span><b>${esc(c.reference||L('Policy clause|पॉलिसी की शर्त|পলিসির ধারা'))}${c.page?' · '+L('page|पन्ना|পাতা')+' '+esc(c.page):''}</b><q lang="en">${esc(c.quote)}</q><small>${esc(c.why)}</small></span></label>`).join('')}`:''
 const fact=aiNote.keyFact?`<p><b>${L('From your policy schedule|आपके पॉलिसी शेड्यूल से|আপনার পলিসি শিডিউল থেকে')}:</b> ${esc(aiNote.keyFact)}</p>`:''
 const policy=policyRun&&!policyRun.busy?policyFailed():aiNote.policy?`<p class="fine">${esc(aiNote.policy)}</p>`:''
 return `<div class="notice aiPanel"><p><b>${icon('ok',17)} ${L('Filled in from your letter. Please check every field.|आपके पत्र से भरा गया है। कृपया हर जानकारी जाँचें।|আপনার চিঠি থেকে পূরণ করা হয়েছে। অনুগ্রহ করে প্রতিটি ঘর মিলিয়ে নিন।')}</b></p>${aiNote.explanation?`<p>${esc(aiNote.explanation)}</p>`:''}${aiNote.appealBy?`<p><b>${appealByText()}</b></p>`:''}${docs}${fact}${clauses}${policy}${policyRun?.busy?`<p class="fine aiWait" role="status"><span class="aiSpin"></span>${L('Checking your policy for clauses that help your appeal. They will appear here in a moment, and you can keep filling in the form.|आपकी पॉलिसी में अपील के पक्ष वाली शर्तें खोजी जा रही हैं। वे कुछ देर में यहाँ दिखेंगी, तब तक फ़ॉर्म भरते रहें।|আপনার পলিসিতে আবেদনের পক্ষে থাকা ধারা খোঁজা হচ্ছে। একটু পরে এখানে দেখা যাবে, ততক্ষণ ফর্ম পূরণ করতে থাকুন।')}</p>`:''}</div>`
}
// Paragraph added to the letter for the ticked clauses.
function citeText(){
 const used=cites.filter(c=>c.use&&(c.sentence||c.quote));if(!used.length)return ''
 return '\n\n'+t('My policy supports a review of this decision:','मेरी पॉलिसी इस निर्णय की पुनः जाँच का समर्थन करती है:','আমার পলিসি এই সিদ্ধান্ত পুনর্বিবেচনার পক্ষে:')+'\n'+used.map(c=>'• '+(c.sentence?c.sentence.trim()+' ':'')+(c.quote?'('+[c.reference,c.page?t('page ','पन्ना ','পাতা ')+c.page:''].filter(Boolean).join(', ')+(c.reference||c.page?': ':'')+'“'+c.quote.trim()+'”)':'')).join('\n')
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return
 const v=el.dataset.act
 if(v==='aiStart'){newDraft();go(10)}
 else if(v==='aiSkip'){go(7)}
 else if(v==='aiPick'){if(!aiBusy)$('#aiInput-'+el.dataset.slot).click()}
 else if(v==='aiDrop'){if(aiBusy)return;aiFiles[el.dataset.slot].splice(+el.dataset.i,1);aiError='';go(10,true)}
 else if(v==='aiRead'){aiRead()}
 else if(v==='policyRetry'){readPolicy()}
 else if(v==='policyPick'){policyPick()}
 else if(v==='policySkip'){policyRun=null;syncPolicy()}
})
document.addEventListener('change',e=>{
 if(e.target.id==='aiAgree'){aiConsent=e.target.checked;$$act('aiRead').disabled=aiBusy||!(aiConsent&&aiFiles.letter.length)}
 if(e.target.dataset?.slot&&e.target.type==='file'){const list=[...e.target.files];e.target.value='';if(list.length)aiAdd(e.target.dataset.slot,list)}
 if(e.target.dataset?.cite!==undefined){const c=cites[+e.target.dataset.cite];if(c){c.use=e.target.checked;if(editingId&&readStore().cases[editingId])storeCase({cites:cites.map(x=>({...x}))},editingId)}}
})
