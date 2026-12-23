const homeTitle=document.title
const trackTitle=()=>L('Case tracker|मामले की स्थिति|দাবির অবস্থা')
const backButton=()=>a('back',icon('back',22),'back backIcon',`aria-label="${back()}" title="${back()}"`)
let returnView=null

// Use a separate history entry and retain only the interface state needed to go back.
function openTracker(push=true){
  if(s===5)return
  returnView={
    page:s,y:scrollY,
    details:$$('main details').map(item=>item.open),
    rows:!$('main')||$('.row.on')!==null,
    spread:!!$('.stackspace.spread'),
    fromLetter:!!document.activeElement?.closest('main [data-act="track"]')
  }
  if(push)history.pushState({claimTracker:true},'','#track')
  go(5)
}
function restorePrevious(){
  const view=returnView||{page:0,y:0,details:[],rows:true}
  returnView=null
  go(view.page)
  $$('main details').forEach((item,i)=>{item.open=!!view.details[i]})
  if(!s){
    if(!view.rows)openStep(step,true)
    if(view.spread)arrangeSheets(step,true)
    $('header').classList.toggle('floating',view.y>95)
    lastY=view.y
  }
  window.scrollTo({top:view.y,behavior:'instant'})
  const origin=view.fromLetter&&view.page===4?$('main [data-act="track"]'):$$act('track')
  origin?.focus({preventScroll:true})
  if(menuReturn?.entry===5&&s===menuReturn.page)backToMenu(menuReturn)
}
function closeTracker(){
  if(history.state?.claimTracker&&returnView)history.back()
  else restorePrevious()
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
addEventListener('popstate',()=>{
  if(dlg.open)dlg.close()
  if(location.hash==='#track')openTracker(false)
  else if(s===5)restorePrevious()
})

Object.assign(paths,{
  time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3.5 2',
  part:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3v18M12 8l3-3M12 13l6-6m-6 11 8-8m-5 10 5-5',
  paid:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
  denied:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9l6 6m0-6-6 6',
  reset:'M3 11a9 9 0 1 1 2 7M3 5v6h6',
  cal:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2M8 17h2'
})

function tracker(){
  const own=myCase(),st=own?own.stage:stage,oc=own?own.outcome:outcome
  const replied=st===2,waiting=st===1
  const title=L('Case <em>tracker.</em>|मामले की <em>स्थिति</em>|দাবির <em>অবস্থা</em>')
  const status=replied?outcomes()[oc]:waiting
    ?L('Waiting for a reply|जवाब का इंतज़ार है|উত্তরের অপেক্ষা')
    :L('Ready to send|भेजने के लिए तैयार|পাঠানোর জন্য প্রস্তুত')
  const when=ms=>ms?shortDate(ms):''
  const events=[
    [L('Draft ready|मसौदा तैयार|খসড়া তৈরি'),own?when(own.created):L('11 Jan|11 जनवरी|11 জানুয়ারি'),
      own?L('Your letter asks for a review of:|आपके पत्र में इसकी दोबारा जाँच का अनुरोध है:|আপনার চিঠিতে যা পুনর্বিবেচনা চাওয়া হয়েছে:')+' '+reasonName(own.reason)
        :L('Your letter asks for a review of the pharmacy bill.|पत्र में दवा के बिल की दोबारा जाँच का अनुरोध है।|চিঠিতে ওষুধের বিল আবার দেখতে বলা হয়েছে।')],
    [L('Appeal sent|अपील भेजी गई|আবেদন পাঠানো হয়েছে'),own?when(own.sentOn):L('12 Jan|12 जनवरी|12 জানুয়ারি'),
      L('Keep the acknowledgement with your claim records.|रसीद अपने क्लेम के दस्तावेज़ों के साथ रखें।|প্রাপ্তিস্বীকারটি দাবির নথির সঙ্গে রাখুন।')],
    [L('Insurer replied|जवाब मिला|উত্তর পাওয়া গেছে'),own?when(own.repliedOn):L('18 Jan|18 जनवरी|18 জানুয়ারি'),
      replied?outcomes()[oc]:'']
  ]
  if(!st)events[1]=[L('Send the appeal|अपील भेजें|আবেদন পাঠান'),'',
    L('Check the letter and send it to your insurer.|पत्र जाँचकर बीमा कंपनी को भेजें।|চিঠি যাচাই করে বিমা সংস্থাকে পাঠান।')]
  if(!replied)events[2]=[L('Insurer’s reply|कंपनी का जवाब|বিমা সংস্থার উত্তর'),'',
    L('Record the decision once you hear back.|जवाब मिलने पर फ़ैसला दर्ज करें।|উত্তর পেলে সিদ্ধান্ত লিখে রাখুন।')]
  const timeline=events.map(([label,date,line],i)=>`
    <li class="${i<=st?'done':i===st+1?'current':'future'}" ${i===st+1?'aria-current="step"':''}>
      <i>${i<=st?icon('ok',16):i===st+1?icon('time',18):''}</i>
      <div><div class="eventName">${label}</div><p>${line}</p></div><span>${date}</span>
    </li>`).join('')
  const hint=waiting?(own?L('Insurer’s reply due|कंपनी का जवाब कब तक|সংস্থার উত্তরের শেষ দিন'):L('Next reminder|अगला रिमाइंडर|পরের রিমাইন্ডার'))
    :replied?L('Reply received|जवाब मिला|উত্তর এসেছে'):L('Draft prepared|मसौदा तैयार|খসড়া তৈরি')
  const hintDate=waiting?(own&&own.sentOn?when(own.sentOn+14*DAY):L('19 January|19 जनवरी|19 জানুয়ারি')):replied?events[2][1]:events[0][1]
  const actionTitle=waiting?L('How did your insurer reply?|क्या जवाब मिला?|কী উত্তর পেয়েছেন?')
    :replied?(oc===0?L('Case closed|मामला बंद|দাবি নিষ্পত্তি হয়েছে'):L('Review the decision|फ़ैसला जाँचें|সিদ্ধান্ত দেখুন'))
    :L('Sent your letter?|पत्र भेज दिया?|চিঠি পাঠিয়েছেন?')
  const actions=waiting?outcomes().map((label,i)=>a('out'+i,
      icon(['paid','part','denied'][i],21)+`<span>${label}</span>`+arrayIcon('right',17),'outcomeButton')).join('')
    :replied?`<p>${oc===0?L('Keep the payment confirmation for your records.|भुगतान की पुष्टि सँभालकर रखें।|টাকা পাওয়ার প্রমাণ রেখে দিন।'):L('Read the written decision and review your options for a further appeal.|लिखित फ़ैसला पढ़ें और आगे अपील के विकल्प देखें।|লিখিত সিদ্ধান্ত দেখে পরবর্তী পদক্ষেপ বিবেচনা করুন।')}</p>`+
         a('reset',icon('reset',18)+(own?L('Change the status|स्थिति बदलें|অবস্থা বদলান'):L('Reset example|फिर से देखें|আবার দেখুন')),'outcomeButton')
    :a('sent',icon('ok',18)+(own?L('Mark as sent today|आज भेजा गया दर्ज करें|আজ পাঠানো হয়েছে'):L('Mark as sent on 12 January|12 जनवरी को भेजा|12 জানুয়ারি পাঠানো হয়েছে')),'outcomeButton')
  const downloadLabel=own?L('Download my letter|मेरा पत्र डाउनलोड करें|আমার চিঠি ডাউনলোড করুন'):L('Download sample letter|नमूना पत्र डाउनलोड करें|নমুনা চিঠি ডাউনলোড করুন')
  const amount=own?(own.amounts?.[0]?asMoney(own.amounts[0]):'—'):qs()[0][(answers[0]||0)+1]
  const ref=own?[own.details?.insurer,own.details?.claim].map(v=>(v||'').trim()).filter(Boolean).map(esc).join(' · '):'CB-1082'
  const label=own?L('My case|मेरा मामला|আমার দাবি'):sample()
  return `<main class="trackerPage">
    <div class="trackerContent">
      <div class="trackIntro">
        <div class="trackerLandscape">${sceneImages('walk',true)}</div>
        <div class="caseRef">${backButton()}<span>${label}</span>${ref?'<b></b>'+ref:''}</div>
        <h1 tabindex="-1">${title}</h1>
        ${own?caseSwitcher(own):''}
      </div>
      <div class="trackerGrid">
        <section class="progressCard surface">
          <div class="timelineLabel">${L('Appeal timeline|अपील का क्रम|আবেদনের ধাপ')}</div>
          <h2 aria-live="polite">${status}</h2>
          <ol class="eventList">${timeline}</ol>
          <div class="nextDate">${icon('cal',20)}<span>${hint}</span><strong>${hintDate}</strong></div>
        </section>
        <section class="amountGlass">
          <div><p>${L('Claim amount|दावे की राशि|দাবির অঙ্ক')}</p><strong>${amount}</strong></div>
          ${a('download',icon('down',18)+steps()[3],'downloadAppeal',`title="${downloadLabel}" aria-label="${downloadLabel}"`)}
        </section>
        <section class="replyCard surface">
          <h2>${actionTitle}</h2><div>${actions}</div>
        </section>
        ${own?ombudsmanCard(own)+deadlineCard(own)+feedbackCard(own):''}
      </div>
      <div class="trackerNotes">
        <p>${icon('shield',18)}${own?L('Your case is saved only in this browser. ClaimBack sends nothing for you.|आपका मामला सिर्फ़ इसी ब्राउज़र में सहेजा गया है। ClaimBack आपकी ओर से कुछ नहीं भेजता।|আপনার দাবি শুধু এই ব্রাউজারে সেভ। ClaimBack আপনার হয়ে কিছু পাঠায় না।'):L('Sample case only. Nothing is saved or emailed.|सिर्फ़ नमूना है। कुछ भी सहेजा या ईमेल नहीं किया जाता।|শুধু নমুনা। কিছু সেভ বা ইমেল করা হয় না।')}</p>
        ${a('contacts',icon('external',16)+L('Where and how to send it|कहाँ और कैसे भेजें|কোথায় ও কীভাবে পাঠাবেন'))}
        ${own?a('edit',icon('pen',16)+L('Edit my letter|पत्र बदलें|চিঠি বদলান')):''}
        ${a('delete',icon('trash',16)+(own?L('Delete my case|मेरा मामला हटाएँ|আমার দাবি মুছুন'):L('Delete sample case|नमूना मामला हटाएँ|নমুনা দাবি মুছুন')))}
      </div>
    </div>
  </main>`
}

// Deadlines. Sources, checked 19 Dec 2026:
// - IRDAI: an insurer must resolve a grievance within 14 days of receiving it
//   (Master Circular on Protection of Policyholders' Interests, 5 Sep 2024; policyholder.gov.in).
// - Council for Insurance Ombudsmen (cioins.co.in/Faqs): you can go to the Ombudsman if the insurer
//   does not reply within one month or you are unhappy with its reply, within one year of the reply,
//   or within one year after that month runs out.
const DAY=864e5
// The Ombudsman's "one month" wait: a full calendar month, and never less than 30 days.
const monthAfter=ms=>{const d=new Date(ms),day=d.getDate();d.setMonth(d.getMonth()+1);if(d.getDate()!==day)d.setDate(0);return Math.max(d.getTime(),ms+30*DAY)}
const dayStart=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);return d.getTime()}
function deadlines(c){
  const list=[]
  if(c.stage===0&&c.ai?.appealBy)list.push(['appealBy',c.ai.appealBy,L('Last day to send your appeal|अपील भेजने की आख़िरी तारीख़|আবেদন পাঠানোর শেষ দিন'),L('From the time limit in your insurer’s letter. Check it against the letter.|कंपनी के पत्र में दी गई समय-सीमा से। पत्र से मिला लें।|সংস্থার চিঠিতে দেওয়া সময়সীমা থেকে। চিঠির সঙ্গে মিলিয়ে নিন।')])
  if(c.stage>=1&&c.sentOn&&c.stage===1){
    list.push(['reply',c.sentOn+14*DAY,L('Insurer should reply by|कंपनी को जवाब देना चाहिए|সংস্থার উত্তর দেওয়ার শেষ দিন'),L('IRDAI asks insurers to resolve complaints within 14 days.|IRDAI के नियम से कंपनी को 14 दिन में शिकायत निपटानी होती है।|IRDAI-এর নিয়মে সংস্থাকে 14 দিনের মধ্যে অভিযোগ মেটাতে হয়।')])
    list.push(['ombFrom',monthAfter(c.sentOn),L('No reply? Ombudsman from|जवाब नहीं? लोकपाल के पास जा सकते हैं|উত্তর নেই? লোকপালের কাছে যেতে পারবেন'),L('If there is no reply within a month, you can complain to the Insurance Ombudsman.|एक महीने में जवाब न मिले तो बीमा लोकपाल को शिकायत कर सकते हैं।|এক মাসে উত্তর না পেলে বিমা লোকপালের কাছে অভিযোগ করতে পারেন।')])
    list.push(['ombBy',monthAfter(c.sentOn)+365*DAY,L('Last day for the Ombudsman|लोकपाल के पास जाने की आख़िरी तारीख़|লোকপালের কাছে যাওয়ার শেষ দিন'),L('One year after that month, if the insurer never replies.|अगर कंपनी जवाब ही न दे, तो उस महीने के एक साल बाद तक।|সংস্থা উত্তর না দিলে ওই মাসের পর এক বছর পর্যন্ত।')])
  }
  if(c.stage===2&&c.outcome>0&&c.repliedOn){
    list.push(['ombNow',c.repliedOn,L('You can go to the Ombudsman now|अब लोकपाल के पास जा सकते हैं|এখন লোকপালের কাছে যেতে পারেন'),L('If you disagree with the reply, the Insurance Ombudsman is free.|जवाब से असहमत हों तो बीमा लोकपाल मुफ़्त है।|উত্তরে অসন্তুষ্ট হলে বিমা লোকপাল বিনামূল্যে।')])
    list.push(['ombBy',c.repliedOn+365*DAY,L('Last day for the Ombudsman|लोकपाल के पास जाने की आख़िरी तारीख़|লোকপালের কাছে যাওয়ার শেষ দিন'),L('Within one year of the insurer’s reply.|कंपनी के जवाब के एक साल के अंदर।|সংস্থার উত্তরের এক বছরের মধ্যে।')])
  }
  return list
}
function countdown(ms){
  const n=Math.round((dayStart(ms)-dayStart(Date.now()))/DAY)
  if(n===0)return L('Today|आज|আজ')
  if(n>0)return n===1?L('Tomorrow|कल|আগামীকাল'):L('In {n} days|{n} दिन बाकी|আর {n} দিন').replace('{n}',n.toLocaleString(numLang()))
  return L('{n} days ago|{n} दिन पहले|{n} দিন আগে').replace('{n}',(-n).toLocaleString(numLang()))
}
const isoDate=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function deadlineCard(c){
  const list=deadlines(c),today=isoDate(Date.now())
  const dateField=(id,label,ms)=>`<label class="dateField">${label}<input type="date" id="${id}" max="${today}" value="${isoDate(ms)}"></label>`
  const fields=(c.stage>=1&&c.sentOn?dateField('sentDate',L('Sent on|भेजा गया|পাঠানো হয়েছে'),c.sentOn):'')+(c.stage===2&&c.repliedOn?dateField('replyDate',L('Reply received on|जवाब मिला|উত্তর পেয়েছেন'),c.repliedOn):'')
  const body=list.length?`<ol class="deadlineList">${list.map(([key,ms,label,note])=>{const past=dayStart(ms)<dayStart(Date.now())&&key!=='ombNow'
      return `<li class="${past?'past':''}"><div><b>${label}</b><p>${note}</p></div><span><strong>${shortDate(ms)}</strong><em>${key==='ombNow'?'':countdown(ms)}</em>${past||key==='ombNow'?'':`<a class="gcal" href="${esc(googleCalendar(c,ms,label,note))}" target="_blank" rel="noopener">${L('Google Calendar|गूगल कैलेंडर|গুগল ক্যালেন্ডার')}</a>`}</span></li>`}).join('')}</ol>
      ${reminderButtons(c)}${c.stage===0?`<p>${L('Your deadlines start when you send the letter. Mark it as sent to see them here.|पत्र भेजने के बाद समय-सीमा शुरू होती है। भेजा गया दर्ज करें, फिर यहाँ दिखेंगी।|চিঠি পাঠানোর পর থেকে সময়সীমা শুরু। পাঠানো হয়েছে চিহ্নিত করলে এখানে দেখাবে।')}</p>`:''}`
    :`<p>${c.stage===0?L('Your deadlines start when you send the letter. Mark it as sent to see them here.|पत्र भेजने के बाद समय-सीमा शुरू होती है। भेजा गया दर्ज करें, फिर यहाँ दिखेंगी।|চিঠি পাঠানোর পর থেকে সময়সীমা শুরু। পাঠানো হয়েছে চিহ্নিত করলে এখানে দেখাবে।'):L('No deadlines left for this case.|इस मामले में कोई समय-सीमा बाकी नहीं।|এই দাবির কোনো সময়সীমা বাকি নেই।')}</p>`
  return `<section class="deadlineCard surface"><div class="timelineLabel">${L('Deadlines|समय-सीमा|সময়সীমা')}</div>${fields?`<div class="dateFields">${fields}</div>`:''}${body}<p class="fine">${L('Based on IRDAI and Insurance Ombudsman rules. Check your policy and the insurer’s letter for any other dates.|IRDAI और बीमा लोकपाल के नियमों के आधार पर। दूसरी तारीख़ों के लिए पॉलिसी और कंपनी का पत्र देखें।|IRDAI ও বিমা লোকপালের নিয়ম অনুযায়ী। অন্য তারিখের জন্য পলিসি ও সংস্থার চিঠি দেখুন।')}</p></section>`
}
// A calendar file with an all-day event and a reminder the day before, for each deadline.
function calendarFile(c){
  const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',ymd=ms=>isoDate(ms).replace(/-/g,'')
  const clean=v=>String(v).replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n')
  const ref=[c.details?.insurer,c.details?.claim].map(v=>(v||'').trim()).filter(Boolean).join(' · ')
  const events=deadlines(c).filter(([key,ms])=>key!=='ombNow'&&dayStart(ms)>=dayStart(Date.now())).map(([key,ms,label,note])=>[
    'BEGIN:VEVENT','UID:'+c.id+'-'+key+'@claimback','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+ymd(ms),'DTEND;VALUE=DATE:'+ymd(ms+DAY),
    'SUMMARY:'+clean('ClaimBack: '+label+(ref?' ('+ref+')':'')),'DESCRIPTION:'+clean(note),
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+clean(label),'TRIGGER:-P1D','END:VALARM','END:VEVENT'].join('\r\n'))
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ClaimBack//Appeal deadlines//EN','CALSCALE:GREGORIAN',...events,'END:VCALENDAR'].join('\r\n')
}
function saveCalendar(){const c=myCase();if(c)fileDownload(new Blob([calendarFile(c)],{type:'text/calendar;charset=utf-8'}),'ClaimBack-deadlines.ics')}
// Switch between saved cases, or start another one.
function caseSwitcher(active){
  const list=allCases()
  return `<div class="caseTabs" role="group" aria-label="${L('My cases|मेरे मामले|আমার দাবি')}">${list.map(c=>`<button type="button" data-act="mycase" data-id="${esc(c.id)}" aria-pressed="${c.id===active.id}">${caseTitle(c)}<small>${shortDate(c.created)}</small></button>`).join('')}${a('start',icon('add',16)+L('New appeal|नई अपील|নতুন আবেদন'),'newCase')}</div>`
}
