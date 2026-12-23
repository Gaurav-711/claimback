// Reminders, the "Did your appeal work?" question, and links to the guide pages.
const guidesUrl=()=>['','/hi','/bn'][lang]+'/guides/'
const pageUrl=name=>['','/hi','/bn'][lang]+`/${name}/`
const aboutLabel=()=>L('About us|हमारे बारे में|আমাদের কথা')
const contactLabel=()=>L('Contact|संपर्क करें|যোগাযোগ')
const guidesLabel=()=>L('Insurance guides|बीमा गाइड|বিমা গাইড')
const feedbackLabel=()=>L('Did your appeal work?|क्या आपकी अपील सफल हुई?|আপনার আবেদন কি কাজে লেগেছে?')

// Reminders are made by the user's own apps, so ClaimBack never holds a phone number or an email address.
// They name the insurer only: claim numbers stay out of links.
const openDeadlines=c=>deadlines(c).filter(([key,ms])=>key!=='ombNow'&&dayStart(ms)>=dayStart(Date.now()))
const caseInsurer=c=>(c.details?.insurer||'').trim()
const trackUrl=()=>location.origin+'/?lang='+root.lang+'#track'
const reminderTitle=()=>L('My insurance appeal dates|मेरी बीमा अपील की तारीख़ें|আমার বিমা আবেদনের তারিখ')
function googleCalendar(c,ms,label,note){
  const ymd=x=>isoDate(x).replace(/-/g,''),who=caseInsurer(c)
  return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'ClaimBack: '+label+(who?' ('+who+')':''),dates:ymd(ms)+'/'+ymd(dayStart(ms)+36*36e5),details:note+'\n'+trackUrl()})
}
function reminderText(c){
  const who=caseInsurer(c)
  return [reminderTitle()+(who?' ('+who+')':''),...openDeadlines(c).map(([,ms,label])=>'• '+label+': '+shortDate(ms)),'',L('Open my case on the same phone or computer:|उसी फ़ोन या कंप्यूटर पर मामला खोलें:|একই ফোন বা কম্পিউটারে দাবি খুলুন:')+' '+trackUrl()].join('\n')
}
function reminderButtons(c){
  if(!openDeadlines(c).length)return ''
  return `<div class="remind"><b>${L('Get reminded|रिमाइंडर पाएँ|রিমাইন্ডার পান')}</b><div class="remindRow">${a('calendar',icon('cal',18)+L('Add to my calendar|कैलेंडर में जोड़ें|ক্যালেন্ডারে যোগ করুন'),'outcomeButton')}${a('remindWhatsapp',icon('chat',18)+L('Send to my WhatsApp|मेरे WhatsApp पर भेजें|আমার WhatsApp-এ পাঠান'),'outcomeButton')}${a('remindEmail',icon('external',18)+L('Email them to me|मुझे ईमेल करें|আমাকে ইমেল করুন'),'outcomeButton')}</div><p class="fine">${L('Only the calendar alerts you when a date is near. WhatsApp and email open with the dates filled in: choose your own chat or address and press send.|तारीख़ पास आने पर सिर्फ़ कैलेंडर याद दिलाता है। WhatsApp और ईमेल तारीख़ों के साथ खुलते हैं: अपनी ही चैट या पता चुनकर भेजें।|তারিখ কাছে এলে শুধু ক্যালেন্ডার মনে করায়। WhatsApp ও ইমেল তারিখসহ খোলে: নিজের চ্যাট বা ঠিকানা বেছে পাঠান।')}</p></div>`
}
function remindMe(how){
  const c=myCase();if(!c)return
  const text=encodeURIComponent(reminderText(c))
  if(how==='remindWhatsapp')window.open('https://wa.me/?text='+text,'_blank','noopener')
  else location.href='mailto:?subject='+encodeURIComponent(reminderTitle())+'&body='+text
}
// On the home page: the one saved case that most needs attention, if any.
function dueNotice(){
  const now=dayStart(Date.now()),found=[]
  for(const c of allCases()){
    if(c.stage!==1||!c.sentOn)continue
    const o=ombudsmanStatus(c),due=dayStart(c.sentOn+14*DAY)
    if(o.ready&&now<=dayStart(o.by))found.push([0,c,L('No reply in a month? Write to the Ombudsman|महीने भर जवाब नहीं? लोकपाल को लिखें|এক মাসে উত্তর নেই? লোকপালকে লিখুন')])
    else if(!o.ready&&now>due)found.push([1,c,L('Your insurer’s reply is overdue|कंपनी का जवाब तय समय पर नहीं आया|সংস্থার উত্তরের সময় পেরিয়ে গেছে')])
    else if(!o.ready&&due-now<=3*DAY)found.push([2,c,L('Insurer’s reply due|कंपनी का जवाब कब तक|সংস্থার উত্তরের শেষ দিন')+': '+countdown(due)])
  }
  if(!found.length)return ''
  const [,c,text]=found.sort((x,y)=>x[0]-y[0])[0]
  return `<button type="button" data-act="dueCase" data-id="${esc(c.id)}" class="dueNotice">${icon('time',18)}<span>${text}</span>${arrayIcon('right',16)}</button>`
}

// "Did your appeal work?" Fixed answers only, so nobody can type personal details by mistake.
const fbResults=()=>[['paid',L('Yes, paid in full|हाँ, पूरा भुगतान मिला|হ্যাঁ, পুরো টাকা পেয়েছি')],['part',L('Partly paid|कुछ भुगतान मिला|কিছু টাকা পেয়েছি')],['no',L('No, rejected again|नहीं, फिर खारिज|না, আবার বাতিল')],['waiting',L('Still waiting|अभी इंतज़ार है|এখনও অপেক্ষায়')]]
const fbHelped=()=>[['yes',L('Yes|हाँ|হ্যাঁ')],['some',L('A little|थोड़ी|কিছুটা')],['no',L('No|नहीं|না')]]
const fbReasons=['documents','waiting-period','room-rent','partial-payment','unclear']
// Turn on once the project has a private Vercel Blob store: api/feedback.js needs it to save answers.
const feedbackOn=true
document.documentElement.classList.toggle('noFeedback',!feedbackOn)
function feedbackCard(c){
  if(!feedbackOn)return ''
  if(c.stage!==2)return ''
  return `<section class="wideCard surface"><div><h2>${feedbackLabel()}</h2><p>${c.feedback?L('Thank you. Your answer helps the next person.|धन्यवाद। आपका जवाब अगले व्यक्ति की मदद करेगा।|ধন্যবাদ। আপনার উত্তর পরের মানুষকে সাহায্য করবে।'):L('Two quick questions, no name needed. It shows us what works.|दो छोटे सवाल, नाम की ज़रूरत नहीं। इससे पता चलता है कि क्या काम करता है।|দুটি ছোট প্রশ্ন, নাম লাগবে না। এতে বোঝা যায় কী কাজে লাগে।')}</p></div>${c.feedback?'':a('feedback',icon('chat',18)+L('Answer|जवाब दें|উত্তর দিন'),'cardCta')}</section>`
}
function openFeedback(){
  const c=myCase(),guess=c?.stage===2?['paid','part','no'][c.outcome]:c?.stage===1?'waiting':''
  const group=(name,legend,list,picked)=>`<fieldset class="fbGroup"><legend>${legend}</legend>${list.map(([v,label])=>`<label class="choice"><input type="radio" name="${name}" value="${v}" required ${v===picked?'checked':''}>${label}</label>`).join('')}</fieldset>`
  modal(feedbackLabel(),`<form id="feedback">${group('fbResult',L('What did the insurer decide?|कंपनी ने क्या फ़ैसला किया?|সংস্থা কী সিদ্ধান্ত নিয়েছে?'),fbResults(),guess)}${group('fbHelped',L('Did ClaimBack help?|क्या ClaimBack से मदद मिली?|ClaimBack কি সাহায্য করেছে?'),fbHelped())}
  <p class="fine">${L('Only these two answers, the type of rejection and the page language are sent. They are added to a count, without your name, claim or letter.|सिर्फ़ ये दो जवाब, अस्वीकृति का प्रकार और पेज की भाषा भेजी जाती है। ये कुल गिनती में जुड़ते हैं, आपके नाम, दावे या पत्र के बिना।|শুধু এই দুটি উত্তর, বাতিলের ধরন ও পেজের ভাষা পাঠানো হয়। এগুলি মোট গণনায় যোগ হয়, আপনার নাম, দাবি বা চিঠি ছাড়া।')}</p>
  <p id="fbError" role="alert" hidden></p><button class="cta yellow" type="submit">${L('Send my answer|जवाब भेजें|উত্তর পাঠান')}</button></form>`)
}
async function sendFeedback(form){
  const button=form.querySelector('[type=submit]'),error=form.querySelector('#fbError'),c=myCase()
  const answer={result:form.elements.fbResult.value,helped:form.elements.fbHelped.value,reason:c?fbReasons[c.reason]:'none',lang:root.lang}
  button.disabled=true;error.hidden=true
  try{
    const res=await fetch('/api/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(answer)})
    if(!res.ok)throw new Error(res.status)
    if(c&&c.stage===2&&readStore().cases[c.id]){const active=readStore().active;storeCase({feedback:true},c.id);setActive(active)}
    if(s===5)go(5,true)
    if(dlg.contains(form))modal(L('Thank you|धन्यवाद|ধন্যবাদ'),`<p>${answer.result==='no'?L('We are sorry it was rejected. You may still be able to go to the Insurance Ombudsman for free. Open your case in Track case to write that complaint.|हमें अफ़सोस है कि यह खारिज हुआ। आप अब भी बीमा लोकपाल के पास मुफ़्त जा सकते हैं। शिकायत लिखने के लिए मामला देखें में अपना मामला खोलें।|বাতিল হওয়ায় আমরা দুঃখিত। এখনও বিনামূল্যে বিমা লোকপালের কাছে যেতে পারেন। অভিযোগ লিখতে দাবি দেখুন থেকে আপনার দাবি খুলুন।'):L('Your answer helps the next person.|आपका जवाब अगले व्यक्ति की मदद करेगा।|আপনার উত্তর পরের মানুষকে সাহায্য করবে।')}</p>`)
  }catch{
    button.disabled=false;error.hidden=false
    error.textContent=L('We could not send it. Please try again later.|भेजा नहीं जा सका। बाद में फिर कोशिश करें।|পাঠানো যায়নি। পরে আবার চেষ্টা করুন।')
  }
}
