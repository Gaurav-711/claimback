const draftCache=new Map()
const draftKey=()=>[lang,draftReason,...amounts,...Object.values(details),...cites.filter(c=>c.use).map(c=>c.reference+c.quote)].join('|')
let slide=0, guide=0, step=0, reveal=50, draftReason=0, amounts=['','']
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const bIcon=(id,g,label,cls='round')=>a(id,arrayIcon(g),cls,`aria-label="${label}" title="${label}"`)
const mark=()=>a('home',`<svg class="brandmark" viewBox="0 0 42 40" fill="none" aria-hidden="true"><path d="M31 5H19a15 15 0 0 0 0 30h8" stroke="currentColor" stroke-width="7.5"/><path d="M41 15H20a5 5 0 0 0 0 10h14v11" stroke="currentColor" stroke-width="7.5"/></svg>ClaimBack`,'logo')
const nav=()=>a('how',more())+a('guide',guideLabel())+a('faq',faqLabel())
function header(){return `<header class="${s?'inside':''}">${mark()}<nav>${nav()}</nav><div class="utilities"><div class="switcher">${a('langs',arrayIcon('globe',19)+['EN','हिंदी','বাংলা'][lang]+arrayIcon('down',14),'lang','aria-expanded="false"')}<div class="popover" hidden>${enhi.map((v,i)=>a('lang'+i,v+(i===lang?icon('ok',16):''),'',`lang="${['en','hi','bn'][i]}"`)).join('')}</div></div>${themeControl()}${a('track',arrayIcon('folder',18)+'<span>'+trackLabel()+'</span>','track glass',`aria-pressed="${s===5}" aria-label="${trackLabel()}" title="${s===5?back():trackLabel()}"`)}${bIcon('menu','menu',L('Menu|मेन्यू|মেনু'),'glass round menuKey')}</div></header>`}
const btn=(id,label,ico='scan',cls='yellow')=>a(id,arrayIcon(ico,21)+'<span>'+label+'</span>','cta '+cls)
function heroText(){let [title,em,copy]=slides[slide].map(L);return dueNotice()+`<div class="kicker"><i></i>${L('Health insurance appeals|स्वास्थ्य बीमा अपील|স্বাস্থ্যবিমার আবেদন')}</div><h1>${title}<em>${em}</em></h1><p>${copy}</p><div class="heroBtns">${btn(['start','compare','gap','guide'][slide],[startLabel(),L('Compare letters|तुलना करें|তুলনা করুন'),L('Check my payment|भुगतान जाँचें|হিসাব দেখুন'),guideLabel()][slide],['pen','panels','scan','folder'][slide])}${btn('sample',tryLabel(),'play','glass')}</div>`}
const story=()=>[
 [L('Read the decision|फ़ैसला पढ़ें|সিদ্ধান্ত পড়ুন'),L('Find the reason on your rejection or settlement letter. Choose the matching issue in the claim guide.|पत्र में वजह खोजें और गाइड में वही विकल्प चुनें।|চিঠিতে কারণটি খুঁজে সহায়িকায় মিলিয়ে নিন।'),guideLabel(),'guide'],
 [L('Check the evidence|सबूत जाँचें|প্রমাণ দেখুন'),L('Compare the original wording with a plain explanation, then see which documents could help.|आसान भाषा में वजह समझें और ज़रूरी कागज़ देखें।|সহজ ব্যাখ্যা পড়ে কী নথি প্রয়োজন দেখুন।'),L('See an example|उदाहरण देखें|উদাহরণ দেখুন'),'compare'],
 [L('Draft your appeal|अपील लिखें|আবেদন লিখুন'),L('Get a letter you can edit, print or copy. Check the facts and send it to your insurer yourself.|पत्र में बदलाव करें, प्रिंट लें या कॉपी करें। जाँचकर खुद भेजें।|চিঠি সম্পাদনা, প্রিন্ট বা কপি করুন। দেখে নিজে পাঠান।'),startLabel(),'start']
]
function stack(){return `<div class="stackspace" data-step="${step}">${bIcon('layers','layers',L('Separate or restack the documents|कागज़ अलग करें या साथ रखें|নথি সাজান বা আলাদা করুন'),'round layers')}<div class="stack">${story().map(([title],i)=>`<div class="sheet sh${i}" data-act="step${i}"><div class="flex between"><strong>${['CLAIM  /  1082','DOCUMENTS','CLAIMBACK'][i]}</strong>${icon(['doc','shield','pen'][i],25)}</div><h3>${[L('Claim decision|दावे पर निर्णय|দাবির সিদ্ধান্ত'),L('Pharmacy bill|दवा का बिल|ওষুধের বিল'),L('Appeal letter|अपील पत्र|আবেদনপত্র')][i]}</h3><div class="rule"></div><div class="rule short"></div><div class="written">${[L('Itemised bill required|पूरा बिल चाहिए|বিস্তারিত বিল চাই'),L('Medicine list included|दवा की सूची संलग्न|ওষুধের তালিকা আছে'),L('Request for review|पुनर्विचार का अनुरोध|পুনর্বিবেচনার অনুরোধ')][i]}</div><div class="rule"></div><div class="rule"></div><div class="rule short"></div></div>`).join('')}</div><div class="stackbar">${story().map((r,i)=>a('step'+i,'','dot',`aria-label="${r[0]}" aria-pressed="${i===step}"`)).join('')}</div></div>`}
function howSection(){return `<section id="how" class="block process"><div class="story"><h2>${L('From rejection<br>to <em>appeal.</em>|फ़ैसले से <em>अपील तक।</em>|সিদ্ধান্ত থেকে <em>আবেদন।</em>')}</h2><div id="rows">${story().map(([head,body,button,id],i)=>`<div class="row ${i===step?'on':''}">${a('step'+i,icon(['doc','shield','pen'][i],23)+`<span>${head}</span>`+icon('add'),'rowbtn',`aria-expanded="${step===i}"`)}<div class="fold"><div><p>${body}</p>${a(id,button,'textlink')}</div></div></div>`).join('')}</div></div>${stack()}</section>`}
function caseContent(){return cases.map((c,i)=>`<article class="case ${guide===i?'chosen':''}" style="--i:${i}">${sceneImages('guide'+c[6])}<button type="button" class="cover" data-act="case${i}" aria-pressed="${i===guide}" aria-label="${L(c[0])}"><span class="plus">${icon('add',22)}</span><span class="sideTitle">${L(c[0])}</span></button><div class="cardCopy" ${i===guide?'':'inert'}><h3>${L(c[0])}</h3><p>${L(c[1])}</p>${a('compare',L('See what it means|वजह समझें|অর্থ বুঝুন'),'pill')}</div></article>`).join('')}
function guideSection(){return `<section class="block guide" id="guide"><div class="flex between caption"><h2>${L('Why was it <em>rejected?</em>|क्लेम <em>क्यों खारिज हुआ?</em>|দাবি <em>বাতিল কেন?</em>')}</h2></div><div class="strip">${caseContent()}</div><div class="casebar flex between">${bIcon('casePrev','left',L('Previous issue|पिछला मुद्दा|আগের সমস্যা'))}<span id="selectedCase">${L(cases[guide][0])}</span>${bIcon('caseNext','right',L('Next issue|अगला मुद्दा|পরের সমস্যা'))}</div><a class="guidesLink" href="${guidesUrl()}">${L('Read the full guides: rejections, cashless and porting|पूरी गाइड पढ़ें: अस्वीकृति, कैशलेस और पोर्टिंग|পুরো গাইড পড়ুন: বাতিল, ক্যাশলেস ও পোর্টিং')} ${arrayIcon('right',17)}</a></section>`}
function compareContent(){let c=cases[guide];return `<div class="compareText"><div class="kicker"><i></i>${L('Sample decision|नमूना फ़ैसला|নমুনা সিদ্ধান্ত')}</div><h2>${L('In <em>plain words.</em>|<em>आसान भाषा में।</em>|<em>সহজ কথায়।</em>')}</h2><div class="pick"><select aria-label="${guideLabel()}" id="reason">${cases.map((item,i)=>`<option value="${i}" ${guide===i?'selected':''}>${L(item[0])}</option>`).join('')}</select>${arrayIcon('down',16)}</div><p>${L(c[4])}</p>${btn('useIssue',L('Draft this appeal|इसकी अपील बनाएँ|খসড়া তৈরি করুন'),'pen')}</div><div class="compareArt"><div class="compareCard" style="--reveal:${reveal}%"><div class="face before"><b>${L('Insurer’s letter|कंपनी का पत्र|সংস্থার চিঠি')}</b><div class="rule"></div><div class="rule short"></div><h3 lang="en">“${c[2]}”</h3><div class="rule"></div><div class="rule short"></div></div><div class="face after"><b>ClaimBack</b><h3>${L(c[3])}</h3>${icon('chat',32)}</div><div class="handle"><span>${arrayIcon('left',15)}${arrayIcon('right',15)}</span></div><input type="range" aria-label="${L('Drag to translate|खींचकर अर्थ देखें|টেনে অর্থ দেখুন')}" id="compareSlider" min="0" max="100" value="${reveal}"></div><div class="switchText flex between">${a('before',L('Original|मूल पत्र|মূল চিঠি'))}${a('half',L('Side by side|दोनों देखें|পাশাপাশি'))}${a('after',L('Plain language|आसान भाषा|সহজ ভাষা'))}</div></div>`}
function home(){return `<section class="hero"><div class="backdrop">${pics.map((f,i)=>`<span class="photo ${slide===i?'show':''}" data-scene="${f}">${sceneImages(f,i===slide)}</span>`).join('')}</div><div class="heroCopy" aria-live="polite">${heroText()}</div>
<div class="heroFoot flex between">${a('how',`<span class="scrollIcon">${arrayIcon('pointer',24)}</span>`+L('Scroll to explore|नीचे देखें|নিচে দেখুন'),'scroll')}
<div class="sliderBar">${bIcon('prev','left',L('Previous image|पिछली तस्वीर|আগের ছবি'))}<div class="slides">${pics.map((f,i)=>a('slide'+i,`<span class="thumbArt">${sceneImages(f)}</span>`,'thumb',`aria-label="${L(slides[i][0])}" aria-pressed="${slide===i}"`)).join('')}</div>${bIcon('next','right',L('Next image|अगली तस्वीर|পরের ছবি'))}</div></div></section>
${howSection()}${guideSection()}<section id="compare" class="block compare">${compareContent()}</section>
<section id="faq" class="block faq"><h2>${L('Good to <em>know.</em>|काम की <em>बातें।</em>|জেনে <em>রাখুন।</em>')}</h2><div>${faqs.map(([q,ans],i)=>`<details name="answers"><summary>${L(q)} ${icon('add',23)}</summary><p>${L(ans)}</p></details>`).join('')}</div></section>
<footer><div class="finale"><div><h2>${L('Ready to <em>appeal?</em>|अपील के लिए <em>तैयार हैं?</em>|আবেদনের জন্য <em>প্রস্তুত?</em>')}</h2>${btn('start',startLabel(),'pen')}</div>
<div class="portrait"><canvas id="portrait" aria-hidden="true"></canvas></div></div>
<div class="footlinks">${mark()}<div class="flex"><a href="${guidesUrl()}">${guidesLabel()}</a><a href="${pageUrl('about')}">${aboutLabel()}</a><a href="${pageUrl('contact')}">${contactLabel()}</a>${a('feedback',feedbackLabel())}${a('privacy',priv())}${a('home',L('Back to top|ऊपर जाएँ|উপরে যান'))}</div></div><p class="legal">${disc()}</p></footer>`}
function go(n,keep=false){
 let pos=window.scrollY
 if(s===5&&n!==5&&location.hash==='#track')history.replaceState(null,'',location.pathname+location.search)
 s=n;document.body.classList.toggle('tracking',s===5)
 document.title=s===5?trackTitle()+' — ClaimBack':homeTitle
 root.lang=['en','hi','bn'][lang];document.documentElement.lang=root.lang
 try{localStorage.setItem('claimback.lang',root.lang)}catch{}
 root.innerHTML=header()+(n===5?tracker():`<main>${n?`<aside class="artside">${sceneImages(['umbrella','guide0','guide3','father','guide0','walk','guide0','guide'+(draftReason%4),'guide'+(draftReason%4),'guide0','guide0','father'][n],true)}</aside><div class="work">${[null,docs,explain,quiz,letter,null,fallback,choose,formAmounts,myLetter,aiUpload,ombudsmanPage][n]()}</div>`:home()}</main>`)
 document.body.classList.toggle('workPage',!!s&&s!==5);document.body.classList.toggle('reduced',reduce)
 if(n===5){
   $('header').classList.toggle('floating',keep&&pos>70)
   if(!keep)$('.trackerPage h1').focus({preventScroll:true})
 }
 if(!n){bindHome();$('header').classList.toggle('floating',keep&&pos>95)}else if(n===9){$('#letterBody').value=draftCache.get(draftKey())??myText()}else if(n===11)$('#letterBody').value=ombudsmanDraft()
 syncBlanks()
 window.scrollTo({top:keep?pos:0,behavior:'instant'})
 syncInstall()
}
function menu(){
 menuReturn=null
 const glyph=k=>k in paths?icon(k,19):arrayIcon(k,19)
 const row=(act,label,ico,note='')=>a(act,`<i class="menuIcon">${glyph(ico)}</i><span class="menuText">${label}${note?`<small>${note}</small>`:''}</span><span class="menuGo">${arrayIcon('right',16)}</span>`,'menuItem')
 const link=(href,label,ico)=>`<a class="menuItem" href="${href}"><i class="menuIcon">${glyph(ico)}</i><span class="menuText">${label}</span><span class="menuGo">${arrayIcon('right',16)}</span></a>`
 const saved=myCase()
 modal(L('Menu|मेन्यू|মেনু'),`<div class="menuLinks">
 ${row('how',more(),'layers')}${row('guide',guideLabel(),'folder')}${row('faq',faqLabel(),'chat')}
 ${row('track',trackLabel(),'time',saved?L('Your saved case|आपका सहेजा मामला|আপনার সেভ করা দাবি'):'')}
 ${row('contacts',L('Insurer & ombudsman contacts|कंपनी और लोकपाल के संपर्क|সংস্থা ও লোকপালের যোগাযোগ'),'external')}
 ${link(guidesUrl(),guidesLabel(),'doc')}
 ${canInstall()?row('install',installLabel(),'phone'):''}${row('sample',tryLabel(),'play')}${row('feedback',feedbackLabel(),'ok')}${link(pageUrl('about'),aboutLabel(),'info')}${link(pageUrl('contact'),contactLabel(),'pen')}${row('privacy',priv(),'shield')}</div>
 <div class="menuFoot">${btn('start',startLabel(),'pen')}<p>${disc()}</p></div>`,'glassSheet menuSheet')}
function savedBanner(){const list=allCases();if(!list.length||editingId)return ''
 return `<div class="notice savedCase"><p><b>${list.length>1?L('Your saved appeals|आपकी सहेजी अपीलें|আপনার সেভ করা আবেদন'):L('You have a saved appeal|आपकी एक अपील सहेजी हुई है|আপনার একটি আবেদন সেভ করা আছে')}</b></p><p class="fine">${L('Continue one of them, or choose a reason below to start a new one. Your saved appeals stay as they are.|इनमें से कोई जारी रखें, या नीचे वजह चुनकर नई अपील शुरू करें। सहेजी अपीलें वैसी ही रहेंगी।|এগুলির একটি চালিয়ে যান, অথবা নিচে কারণ বেছে নতুন আবেদন শুরু করুন। সেভ করা আবেদনগুলি থেকে যাবে।')}</p><div class="savedList">${list.map(c=>`<button type="button" data-act="resume" data-id="${esc(c.id)}" class="outline"><span>${caseTitle(c)}<small>${reasonName(c.reason)} · ${shortDate(c.created)}</small></span>${arrayIcon('right',17)}</button>`).join('')}</div></div>`}
function choose(){return frame(0,L('What did the insurer say?|कंपनी ने क्या कहा?|সংস্থা কী বলেছে?'),L('Choose the closest reason from your letter. You can edit the draft before downloading it.|अपने पत्र के अनुसार वजह चुनें। डाउनलोड से पहले मसौदा बदल सकते हैं।|চিঠির সঙ্গে মেলে এমন কারণটি বেছে নিন। ডাউনলোডের আগে খসড়া বদলাতে পারেন।'),savedBanner()+a('aiStart',`<i class="reasonArt aiArt">${arrayIcon('scan',30)}</i><span class="aiLabel">${L('Read my letter for me|मेरा पत्र पढ़कर भरें|আমার চিঠি পড়ে দিন')}<small>${L('Upload a photo or PDF. Add your policy to find clauses that help.|फ़ोटो या PDF अपलोड करें। पॉलिसी जोड़ें तो मददगार शर्तें भी मिलेंगी।|ছবি বা PDF দিন। পলিসি দিলে সহায়ক ধারাও খুঁজে দেব।')}</small></span><span>${arrayIcon('right',18)}</span>`,'reasonBtn aiBtn')+`<p class="fine orPick">${L('Or choose the reason yourself|या वजह खुद चुनें|অথবা কারণটি নিজে বেছে নিন')}</p>`+cases.map(([name],i)=>a('pick'+i,`<i class="reasonArt">${sceneImages('guide'+i)}</i>${L(name)}<span>${arrayIcon('right',18)}</span>`,'reasonBtn')).join('')+a('unclear',L('The reason is unclear|वजह स्पष्ट नहीं है|কারণ স্পষ্ট নয়'),'link'))}
const asMoney=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})
function gapText(){return amounts[0]!==''&&amounts[1]!==''?L('Difference|अंतर|পার্থক্য')+'  '+asMoney(Math.max(0,Number(amounts[0])-Number(amounts[1]))):''}
const paidTooMuch=()=>amounts[0]!==''&&Number(amounts[1])>Number(amounts[0])
// The letter waits for the policy: its clauses are the strongest part of the appeal.
const createLabel=()=>policyRun?.busy?L('Checking your policy…|आपकी पॉलिसी जाँची जा रही है…|আপনার পলিসি দেখা হচ্ছে…'):L('Create my draft|मेरा पत्र बनाएँ|খসড়া তৈরি করুন')
function syncCreate(){const b=$('#figures button[type=submit]');if(b){b.disabled=!!policyRun||paidTooMuch();b.textContent=createLabel()}}
function formAmounts(){return frame(0,draftReason===4?L('Unclear reason|अस्पष्ट कारण|অস্পষ্ট কারণ'):L(cases[draftReason][0]),L('Fill in what you know. Every field is optional, and blanks stay as placeholders in the letter.|जो पता है वह भरें। सब कुछ वैकल्पिक है, खाली जगह पत्र में बाद में भर सकते हैं।|যা জানেন তা লিখুন। সব ঘর ঐচ্ছিক, ফাঁকা অংশ পরে চিঠিতে পূরণ করতে পারবেন।'),aiPanel()+`<form id="figures">${[[L('Your claim|आपका दावा|আপনার দাবি'),0]].map(([legend,g])=>`<fieldset class="claimDetails"><legend>${legend}</legend>${detailFields().filter(f=>f[4]===g).map(([key,label,hint,auto])=>`<label class="money field">${label}<span><input name="${key}" type="${key==='email'?'email':key==='phone'?'tel':'text'}" maxlength="${key==='wording'?400:key==='address'||key==='priorCover'||key==='groAddress'?200:80}" autocomplete="${auto}" placeholder="${esc(hint)}" value="${esc(details[key])}"></span></label>`).join('')}</fieldset>`).join('')}${[L('Claim amount|दावे की राशि|দাবির অঙ্ক'),L('Amount paid|मिली राशि|পাওয়া টাকা')].map((label,i)=>`<label class="money">${label}<span>₹<input name="sum${i}" type="number" step="0.01" min="0" max="9999999999" inputmode="decimal" placeholder="0" value="${amounts[i]}"></span></label>`).join('')}<div class="notice" id="gap" role="status" ${gapText()?'':'hidden'}>${gapText()}</div>${[[L('Your contact details|आपके संपर्क विवरण|আপনার যোগাযোগের তথ্য'),1]].map(([legend,g])=>`<fieldset class="claimDetails"><legend>${legend}</legend>${detailFields().filter(f=>f[4]===g).map(([key,label,hint,auto])=>`<label class="money field">${label}<span><input name="${key}" type="${key==='email'?'email':key==='phone'?'tel':'text'}" maxlength="${key==='wording'?400:key==='address'||key==='priorCover'||key==='groAddress'?200:80}" autocomplete="${auto}" placeholder="${esc(hint)}" value="${esc(details[key])}"></span></label>`).join('')}</fieldset>`).join('')}<p class="fine savedNote">${icon('shield',16)} ${L('Saved only in this browser on this device, so you can come back to it. Your drafts are not sent to ClaimBack. Delete it any time from the case tracker.|यह सिर्फ़ इसी डिवाइस के ब्राउज़र में सहेजा जाता है ताकि आप बाद में लौट सकें। आपके मसौदे ClaimBack को नहीं भेजे जाते। मामला देखें पेज से कभी भी हटा सकते हैं।|শুধু এই ডিভাইসের ব্রাউজারে সেভ থাকে, যাতে পরে ফিরে আসতে পারেন। আপনার খসড়া ClaimBack-এ পাঠানো হয় না। দাবির অবস্থা পেজ থেকে যেকোনো সময় মুছতে পারেন।')}</p><div id="policyGate" role="status">${policyGate()}</div><button class="primary" type="submit" ${policyRun||paidTooMuch()?'disabled':''}>${createLabel()}</button></form><p class="disclaimer">${disc()}</p>`)}
// The user's own appeal, as an editable formal letter. share.js turns it into a formal PDF:
// tab-separated lines become a table, "1." lines get a hanging indent and the subject line is bold.
const enclosureList=()=>{
 const base=[t('Copy of your decision letter','आपके निर्णय पत्र की कॉपी','আপনাদের সিদ্ধান্তের চিঠির কপি'),t('Discharge summary and final hospital bill','डिस्चार्ज समरी और अस्पताल का अंतिम बिल','ডিসচার্জ সামারি ও হাসপাতালের চূড়ান্ত বিল')]
 const extra=[[t('The documents you asked for, with proof of any sent earlier','आपके माँगे गए दस्तावेज़, और पहले भेजे गए कागज़ों का प्रमाण','আপনাদের চাওয়া নথি, এবং আগে পাঠানো নথির প্রমাণ')],
  [t('Previous policy schedules showing continuous cover','पिछली पॉलिसियों के शेड्यूल जिनसे लगातार कवर दिखता है','ধারাবাহিক কভার দেখানো আগের পলিসির শিডিউল'),t('Portability form, if the policy was ported','पोर्टेबिलिटी फ़ॉर्म, अगर पॉलिसी पोर्ट की गई थी','পোর্টেবিলিটি ফর্ম, পলিসি পোর্ট করা হলে')],
  [t('Hospital room tariff and itemised bill','अस्पताल का कमरा शुल्क और मदवार बिल','হাসপাতালের ঘরভাড়ার তালিকা ও বিস্তারিত বিল')],
  [t('Settlement statement and itemised hospital bill','भुगतान विवरण और मदवार अस्पताल बिल','নিষ্পত্তির বিবরণ ও বিস্তারিত হাসপাতাল বিল')],[]][draftReason]||[]
 const fromAi=(aiNote?.enclosures||[]).filter(Boolean)
 return [...new Set([...base,...(fromAi.length?fromAi:extra),t('Copy of the policy schedule','पॉलिसी शेड्यूल की कॉपी','পলিসি শিডিউলের কপি')])]
}
const tidy=x=>x.replace(/\s+/g,' ').replace(/\s*,[\s,]*/g,', ').replace(/^[,\s]+|[,\s]+$/g,'')
// Facts and policy clauses that support the user, used by the appeal and by the Ombudsman complaint.
function supportPoints(){
 const points=[],prior=tidy(details.priorCover||'')
 if(prior&&!aiNote?.keyFact)points.push(t('Earlier and continuous cover: ','पहले का और लगातार कवर: ','আগের ও ধারাবাহিক কভার: ')+prior.replace(/[.।]?$/,/[\u0900-\u09FF]/.test(prior)?'।':'.'))
 if(aiNote?.keyFact)points.push(aiNote.keyFact.trim())
 const used=cites.filter(c=>c.use&&(c.sentence||c.quote))
 for(const c of used)points.push((c.sentence?c.sentence.trim()+' ':'')+(c.quote?'('+[c.reference,c.page?t('page ','पृष्ठ ','পৃষ্ঠা ')+c.page:''].filter(Boolean).join(', ')+(c.reference||c.page?': ':'')+'“'+c.quote.trim()+'”)':''))
 return {points,cited:used.length>0}
}
// The sender's name, address and contact lines, then the place and date.
function senderLines(){
 const v=k=>tidy(details[k]||''),blank=(en,hi,bn)=>'['+t(en,hi,bn)+']'
 const today=new Date().toLocaleDateString(numLang(),{day:'numeric',month:'long',year:'numeric'})
 const contact=[v('phone')&&t('Phone: ','फ़ोन: ','ফোন: ')+v('phone'),v('email')&&t('Email: ','ईमेल: ','ইমেল: ')+v('email')].filter(Boolean)
 const town=v('address').split(',').map(x=>x.replace(/\b\d{6}\b|\bPIN\b[:\s-]*/gi,'').trim()).filter(x=>/\p{L}{3}/u.test(x)).pop()
 return [v('name')||blank('Your name','आपका नाम','আপনার নাম'),v('address')||blank('Your address','आपका पता','আপনার ঠিকানা'),
  contact.join('  |  ')||blank('Phone and email','फ़ोन और ईमेल','ফোন ও ইমেল'),'',t('Place: ','स्थान: ','স্থান: ')+(town||blank('city','शहर','শহর')),t('Date: ','दिनांक: ','তারিখ: ')+today,'']
}
function myText(){
 const d=details,v=k=>tidy(d[k]||''),blank=(en,hi,bn)=>'['+t(en,hi,bn)+']'
 const claimed=amounts[0]!==''?Number(amounts[0]):null,paid=amounts[1]!==''?Number(amounts[1]):null
 const disputed=claimed!==null?Math.max(0,claimed-(paid||0)):null
 const partly=paid>0
 const lines=[]
 // Sender
 lines.push(...senderLines())
 // Recipient
 lines.push(t('To','प्रति','প্রাপক'),t('The Grievance Redressal Officer','शिकायत निवारण अधिकारी','অভিযোগ নিষ্পত্তি আধিকারিক'),v('insurer')||blank('Insurance company','बीमा कंपनी','বিমা সংস্থা'))
 {const ins=v('insurer').toLowerCase(),addr=v('groAddress').replace(/[.]$/,'')
  const rest=ins&&addr.toLowerCase().startsWith(ins)?tidy(addr.slice(ins.length)):addr
  if(rest)lines.push(rest)}
 lines.push('')
 // Subject and references
 const claimNo=v('claim')||blank('claim number','दावा संख्या','দাবি নম্বর')
 lines.push((partly?t('Subject: Appeal against partial settlement of claim no. ','विषय: दावा संख्या ','বিষয়: দাবি নম্বর '):t('Subject: Appeal against rejection of claim no. ','विषय: दावा संख्या ','বিষয়: দাবি নম্বর '))+claimNo+(partly?t(', and request for full payment',' के आंशिक भुगतान के विरुद्ध अपील और पूरे भुगतान का अनुरोध',' আংশিক নিষ্পত্তির বিরুদ্ধে আবেদন ও সম্পূর্ণ অর্থপ্রদানের অনুরোধ'):t(', and request for payment',' की अस्वीकृति के विरुद्ध अपील और भुगतान का अनुरोध',' বাতিলের বিরুদ্ধে আবেদন ও অর্থপ্রদানের অনুরোধ')),'')
 const refs=[[t('Policy number','पॉलिसी संख्या','পলিসি নম্বর'),v('policy')||blank('policy number','पॉलिसी संख्या','পলিসি নম্বর')],[t('Claim number','दावा संख्या','দাবি নম্বর'),claimNo],
  [t('Policyholder','पॉलिसीधारक','পলিসিধারী'),v('name')||blank('name','नाम','নাম')],v('patient')&&[t('Patient','मरीज़','রোগী'),v('patient')],
  v('hospital')&&[t('Hospital','अस्पताल','হাসপাতাল'),v('hospital')],(v('admitted')||v('discharged'))&&[t('Admission','भर्ती','ভর্তি'),[v('admitted'),v('discharged')].filter(Boolean).join(t(' to ',' से ',' থেকে '))]].filter(Boolean)
 refs.forEach(([k,val])=>lines.push(k+'\t'+val));lines.push('')
 // Body
 lines.push(t('Dear Sir or Madam,','महोदय/महोदया,','মহাশয়/মহাশয়া,'),'')
 const quoted=v('wording')
 lines.push((partly?t('I am writing about your settlement of the above claim.','यह पत्र उपरोक्त दावे के आपके भुगतान के संबंध में है।','উপরোক্ত দাবির নিষ্পত্তি সম্পর্কে লিখছি।'):t('I am writing about your decision to reject the above claim.','यह पत्र उपरोक्त दावे को अस्वीकार करने के आपके निर्णय के संबंध में है।','উপরোক্ত দাবি বাতিলের সিদ্ধান্ত সম্পর্কে লিখছি।'))+(quoted?' '+t('Your letter states: ','आपके पत्र में लिखा है: ','আপনাদের চিঠিতে লেখা আছে: ')+'“'+quoted+'”'+(/[.!?।…]$/.test(quoted)?'':t('.','।','।')):'')+' '+t('I do not agree with this decision, for the reasons below, and request a review.','नीचे दिए कारणों से मैं इस निर्णय से सहमत नहीं हूँ। मेरा अनुरोध है कि इसकी पुनः जाँच की जाए।','নিচের কারণগুলির জন্য আমি এই সিদ্ধান্তের সঙ্গে একমত নই এবং পুনর্বিবেচনার অনুরোধ করছি।'),'')
 if(claimed!==null){
  lines.push(t('Amount claimed','दावे की राशि','দাবির অঙ্ক')+'\t'+asMoney(claimed))
  if(paid!==null)lines.push(t('Amount paid','भुगतान की गई राशि','প্রদত্ত অঙ্ক')+'\t'+asMoney(paid))
  lines.push(t('Amount in dispute','विवादित राशि','বিতর্কিত অঙ্ক')+'\t'+asMoney(disputed),'')
 }
 const {points,cited}=supportPoints()
 if(!cited)points.push(draftReason===4?L('Please explain the reason for your decision and identify the relevant policy clause in writing.|कृपया लिखित में कारण और पॉलिसी की शर्त बताएँ।|অনুগ্রহ করে লিখিতভাবে কারণ ও পলিসির ধারা জানান।'):L(cases[draftReason][5]))
 if(points.length){lines.push(t('My grounds for appeal:','अपील के मेरे आधार:','আমার আবেদনের ভিত্তি:'));points.forEach((p,i)=>lines.push((i+1)+'. '+p));lines.push('')}
 // Request
 lines.push(t('I therefore request you to review the claim and pay ','अतः अनुरोध है कि दावे की पुनः जाँच करें और ','অতএব অনুরোধ, দাবিটি পুনর্বিবেচনা করে ')+(disputed?asMoney(disputed):t('the amount due','देय राशि','প্রাপ্য অঙ্ক'))+t(', and to reply to me in writing within 14 days of receiving this letter. If the claim is not settled, I will approach the Insurance Ombudsman.',' का भुगतान करें, और यह पत्र मिलने के 14 दिनों के भीतर लिखित में उत्तर दें। दावे का निपटारा न होने पर यह मामला बीमा लोकपाल के पास ले जाया जाएगा।',' প্রদান করুন, এবং এই চিঠি পাওয়ার 14 দিনের মধ্যে লিখিতভাবে উত্তর দিন। দাবির নিষ্পত্তি না হলে আমি বিমা লোকপালের কাছে যাব।'),'')
 lines.push(t('Yours faithfully,','सादर,','বিনীত,'),'','','','________________________',v('name')||blank('Name','नाम','নাম'),t('Policyholder','पॉलिसीधारक','পলিসিধারী'),'')
 lines.push(t('Enclosures:','संलग्नक:','সংযুক্তি:'));enclosureList().forEach((e,i)=>lines.push((i+1)+'. '+e))
 return lines.join('\n')
}
function myLetter(){return frame(0,L('Review your draft|मसौदा जाँचें|খসড়া দেখুন'),L('Edit the wording here. Your changes are saved in this browser. Fill in anything still in [brackets] before you send it.|यहाँ बदलाव करें। बदलाव इसी ब्राउज़र में सहेजे जाते हैं। भेजने से पहले [कोष्ठक] वाली जगहें भरें।|এখানে সম্পাদনা করুন। পরিবর্তন এই ব্রাউজারে সেভ থাকে। পাঠানোর আগে [বন্ধনী]-র অংশগুলি পূরণ করুন।'),appealByNote()+blankNote()+`<textarea id="letterBody" rows="13" aria-label="${steps()[3]}"></textarea><div class="printOnly" id="printLetter"></div><p class="disclaimer">${disc()}</p>`+a('pdf',icon('down')+L('Download PDF|PDF डाउनलोड करें|PDF ডাউনলোড করুন'),'primary')+`${a('contacts',icon('external',18)+L('Where and how to send it|कहाँ और कैसे भेजें|কোথায় ও কীভাবে পাঠাবেন'),'outline')}${a('track',icon('time',18)+L('Track this appeal|इस अपील की स्थिति देखें|এই আবেদনের অবস্থা দেখুন'),'outline')}<div class="buttons">${a('whatsapp',icon('chat',17)+L('Share on WhatsApp|WhatsApp पर भेजें|WhatsApp-এ পাঠান'))}${a('copy',arrayIcon('copy',17)+L('Copy|कॉपी करें|কপি করুন'))}${a('print',L('Print|प्रिंट|প্রিন্ট'))}${a('saveTxt',L('Text file|टेक्स्ट फ़ाइल|টেক্সট ফাইল'))}</div><div class="notice">${(draftReason===4?L('Attach a copy of the decision.|पत्र की कॉपी लगाएँ।|চিঠির কপি দিন।'):L(cases[draftReason][4]))}</div>`)}
// [Placeholders] still in the letter: shown above it, and asked about before it is downloaded, printed or shared.
const blankWords=new Set(['Your name|आपका नाम|আপনার নাম','Your address|आपका पता|আপনার ঠিকানা','Phone and email|फ़ोन और ईमेल|ফোন ও ইমেল','city|शहर|শহর','Insurance company|बीमा कंपनी|বিমা সংস্থা','claim number|दावा संख्या|দাবি নম্বর','policy number|पॉलिसी संख्या|পলিসি নম্বর','name|नाम|নাম','Name|नाम|নাম','date|तारीख़|তারিখ','amount|राशि|অঙ্ক'].flatMap(x=>x.split('|')))
const blanksIn=text=>[...new Set([...text.matchAll(/\[([^\[\]\n]+)\]/g)].filter(m=>blankWords.has(m[1])).map(m=>m[0]))]
const blankNote=()=>'<div class="notice" id="blankNote" role="status" hidden></div>'
function syncBlanks(){
 const note=$('#blankNote');if(!note)return
 const left=blanksIn($('#letterBody').value),html=left.length?`<p><b>${L('Still to fill in|अभी भरना बाकी है|এখনও পূরণ করা বাকি')}:</b> ${left.map(esc).join(', ')}</p>${a('blankFix',L('Show me where|जगह दिखाएँ|কোথায় দেখান'),'textlink')}`:''
 if(note.dataset.left!==left.join()){note.dataset.left=left.join();note.innerHTML=html}
 note.hidden=!left.length
}
// Puts the cursor on the first placeholder, so typing replaces it.
function showBlank(){
 const box=$('#letterBody');if(!box)return
 const first=blanksIn(box.value)[0];if(!first)return
 const at=box.value.indexOf(first)
 box.focus({preventScroll:true});box.setSelectionRange(at,at+first.length)
 box.scrollTop=Math.max(0,box.scrollHeight*at/box.value.length-box.clientHeight/3)
 box.scrollIntoView({block:'center',behavior:reduce?'instant':'smooth'})
}
let afterBlanks=null
function checkBlanks(text,run){
 const left=blanksIn(text);if(!left.length)return run()
 modal(L('Your letter still has blanks|पत्र में अभी खाली जगहें हैं|চিঠিতে এখনও ফাঁকা জায়গা আছে'),`<p>${L('These are not filled in yet:|ये अभी नहीं भरे गए हैं:|এগুলি এখনও পূরণ করা হয়নি:')}</p>${li(left.map(esc))}<div class="buttons flex">${a('blankFix',L('Fill them in|अभी भरें|এখন পূরণ করুন'))}${a('blankGo',L('Continue anyway|फिर भी आगे बढ़ें|তবুও এগিয়ে যান'))}</div>`)
 afterBlanks=run
}
// The last day to appeal, when the insurer's letter gives one. ai.js works it out from the letter.
function appealByText(){
 const by=aiNote?.appealBy;if(!by)return L('Check the insurer’s letter for a last date to appeal, and send yours before it.|कंपनी के पत्र में अपील की आख़िरी तारीख़ देखें और उससे पहले भेजें।|সংস্থার চিঠিতে আবেদনের শেষ তারিখ দেখুন এবং তার আগে পাঠান।')
 return (dayStart(by)<dayStart(Date.now())?L('The time limit in your insurer’s letter ended on {d}. Send your appeal as soon as you can and ask them to accept it.|कंपनी के पत्र में दी गई समय-सीमा {d} को पूरी हो चुकी है। अपील जल्द से जल्द भेजें और उसे स्वीकार करने का अनुरोध करें।|সংস্থার চিঠিতে দেওয়া সময়সীমা {d}-এ শেষ হয়েছে। যত তাড়াতাড়ি সম্ভব আবেদন পাঠান এবং তা গ্রহণ করার অনুরোধ করুন।'):L('Your insurer’s letter gives a time limit. Send your appeal by {d}.|कंपनी के पत्र में समय-सीमा दी गई है। अपनी अपील {d} तक भेजें।|সংস্থার চিঠিতে সময়সীমা দেওয়া আছে। {d}-এর মধ্যে আবেদন পাঠান।')).replace('{d}',new Date(by).toLocaleDateString(numLang(),{day:'numeric',month:'long',year:'numeric'}))
}
const appealByNote=()=>`<div class="notice"><p>${icon('time',17)} ${appealByText()}</p></div>`
function getDraft(){return $('#letterBody').value.trim()}
function saveTxt(text=getDraft()){let l=document.createElement('a');l.href=URL.createObjectURL(new Blob(['\uFEFF'+text+'\n\n—\n'+disc()],{type:'text/plain;charset=utf-8'}));l.download='ClaimBack-'+root.lang+'.txt';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),2000)}
