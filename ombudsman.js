// A complaint to the Insurance Ombudsman, written from a saved case.
// Rules, checked 20 Dec 2026 on cioins.co.in/Faqs, /FAQ_Online and /Complaint/Online:
// - First complain to the insurer. Then you can go to the Ombudsman if it rejects the complaint, if you are
//   unhappy with its reply, or if it has not replied within one month.
// - File within one year of the reply, or within one year after that month runs out.
// - The compensation sought can be up to ₹50 lakh. There is no fee and no lawyer is needed.
// - The same matter must not be pending in, or decided by, a court, consumer forum or arbitrator.
// - Needed: copy of the complaint to the insurer, ID and address proof. Also: insurer's letter, policy, photograph.
const OMB_LIMIT=5000000
function ombudsmanStatus(c){
  if(!c)return null
  if(c.stage===1&&c.sentOn){const from=monthAfter(c.sentOn);return {why:'silent',from,by:from+365*DAY,ready:dayStart(Date.now())>=dayStart(from)}}
  if(c.stage===2&&c.outcome>0&&c.repliedOn)return {why:'reply',from:c.repliedOn,by:c.repliedOn+365*DAY,ready:true}
  return null
}
function ombudsmanCard(c){
  const o=ombudsmanStatus(c);if(!o)return ''
  const late=dayStart(Date.now())>dayStart(o.by)
  const text=!o.ready?L('If your insurer has not replied by {d}, ClaimBack will write your Ombudsman complaint from this case. Come back here then.|अगर {d} तक कंपनी का जवाब न आए, तो ClaimBack इसी मामले से आपकी लोकपाल शिकायत लिख देगा। तब यहाँ लौटें।|{d}-এর মধ্যে সংস্থার উত্তর না এলে ClaimBack এই দাবি থেকেই আপনার লোকপালের অভিযোগ লিখে দেবে। তখন এখানে ফিরে আসুন।').replace('{d}',shortDate(o.from))
    :late?L('The one-year limit seems to have passed on {d}. The Ombudsman may not accept the complaint. Call 155255 to ask before you file.|लगता है एक साल की सीमा {d} को पूरी हो गई। लोकपाल शिकायत स्वीकार न भी करे। दर्ज करने से पहले 155255 पर पूछें।|মনে হচ্ছে এক বছরের সীমা {d}-এ শেষ হয়েছে। লোকপাল অভিযোগ না-ও নিতে পারেন। জমা দেওয়ার আগে 155255-এ জেনে নিন।').replace('{d}',shortDate(o.by))
    :o.why==='silent'?L('A month has passed without a reply. You can now complain to the Insurance Ombudsman for free. We will write the letter from your saved case.|एक महीना बीत गया और जवाब नहीं आया। अब आप बीमा लोकपाल को मुफ़्त शिकायत कर सकते हैं। पत्र हम आपके सहेजे मामले से लिख देंगे।|এক মাস কেটে গেছে, উত্তর আসেনি। এখন বিনামূল্যে বিমা লোকপালের কাছে অভিযোগ করতে পারেন। সেভ করা দাবি থেকে চিঠি আমরা লিখে দেব।')
    :L('If you disagree with the insurer’s reply, you can complain to the Insurance Ombudsman for free. We will write the letter from your saved case.|कंपनी के जवाब से असहमत हों तो बीमा लोकपाल को मुफ़्त शिकायत कर सकते हैं। पत्र हम आपके सहेजे मामले से लिख देंगे।|সংস্থার উত্তরে একমত না হলে বিনামূল্যে বিমা লোকপালের কাছে অভিযোগ করতে পারেন। সেভ করা দাবি থেকে চিঠি আমরা লিখে দেব।')
  return `<section class="wideCard surface ${o.ready&&!late?'isReady':''}"><div><div class="timelineLabel">${L('Next step|अगला कदम|পরের ধাপ')}</div><h2>${L('Insurance Ombudsman|बीमा लोकपाल|বিমা লোকপাল')}</h2><p>${text}</p></div>${o.ready?a('omb',icon('pen',18)+L('Write my complaint|मेरी शिकायत लिखें|আমার অভিযোগ লিখুন'),'cardCta'):''}</section>`
}

// One choice for each state and office, because some states are shared between offices.
const ombOffices=()=>states.flatMap(([name,list])=>list.map(([key,area])=>({id:name.split('|')[0]+'|'+key,state:name,key,area,only:list.length===1})))
function officeIndex(c){
  const all=ombOffices();if(c?.office)return all.findIndex(o=>o.id===c.office)
  const guess=guessState(details.address),st=guess>=0?guess:c?.pick?.state??-1
  return st>=0&&st<states.length?all.findIndex(o=>o.only&&o.state===states[st][0]):-1
}
function officeLine(i){
  const o=ombOffices()[i],city=o?L(ombudsmen[o.key][0]):'['+t('city','शहर','শহর')+']'
  return t('Office of the Insurance Ombudsman, ','बीमा लोकपाल कार्यालय, ','বিমা লোকপালের কার্যালয়, ')+city
}
const ombudsmanKey=c=>JSON.stringify([c.stage,c.outcome,c.sentOn,c.repliedOn,draftReason,amounts,details,cites.filter(x=>x.use).map(x=>x.reference+x.quote)])
function ombudsmanDraft(){const c=myCase(),saved=c?.omb?.[lang];return saved&&saved.key===ombudsmanKey(c)?saved.text:ombudsmanText(c)}
function saveOmbudsman(text){const c=myCase();if(c)storeCase({omb:{...c.omb,[lang]:{key:ombudsmanKey(c),text}}})}
// Changing the office updates its line in the letter and keeps the user's other edits.
function pickOffice(i){
  const c=myCase();if(!c)return
  const was=officeLine(officeIndex(c)),saved=c.omb?.[lang]
  storeCase({office:ombOffices()[i].id})
  if(saved&&saved.key===ombudsmanKey(c))saveOmbudsman(getDraft().replace(was,()=>officeLine(i)))
  go(11,true);$('#dd-office').focus({preventScroll:true})
}

// What the user asks the Ombudsman to look at, for each reason.
const ombAsk=()=>[
  L('The insurer cited missing documents. I request the Ombudsman to check which documents it asked for, what I submitted, and whether the claim can be settled on the documents now available.|कंपनी ने कागज़ अधूरे होने की बात कही है। अनुरोध है कि लोकपाल देखें कि कौन से दस्तावेज़ माँगे गए, मैंने क्या जमा किया और क्या उपलब्ध दस्तावेज़ों पर दावा निपटाया जा सकता है।|সংস্থা নথি কম থাকার কথা বলেছে। অনুরোধ, লোকপাল দেখুন কোন নথি চাওয়া হয়েছিল, আমি কী জমা দিয়েছি এবং এখনকার নথির ভিত্তিতে দাবি মেটানো যায় কি না।'),
  L('The insurer cited a waiting period. I request the Ombudsman to check the clause it used, the date my cover began, and whether my earlier continuous cover was counted.|कंपनी ने प्रतीक्षा अवधि का हवाला दिया है। अनुरोध है कि लोकपाल लगाई गई शर्त, मेरे कवर की शुरुआत की तारीख़ और पिछले लगातार कवर की गिनती जाँचें।|সংস্থা অপেক্ষার সময়ের কথা বলেছে। অনুরোধ, লোকপাল প্রযুক্ত ধারা, আমার কভার শুরুর তারিখ এবং আগের ধারাবাহিক কভার গণনা হয়েছে কি না যাচাই করুন।'),
  L('The insurer reduced the payment because of a room rent limit. I request the Ombudsman to check the limit in my policy and the calculation of every related deduction.|कंपनी ने कमरे के किराये की सीमा के कारण भुगतान घटाया है। अनुरोध है कि लोकपाल पॉलिसी में लिखी सीमा और हर संबंधित कटौती का हिसाब जाँचें।|ঘরভাড়ার সীমার জন্য সংস্থা টাকা কমিয়েছে। অনুরোধ, লোকপাল পলিসির সীমা ও প্রতিটি সংশ্লিষ্ট কাটার হিসাব যাচাই করুন।'),
  L('The insurer paid only part of the bill. I request the Ombudsman to check each deduction against my policy wording and the itemised bill.|कंपनी ने बिल का केवल एक हिस्सा चुकाया है। अनुरोध है कि लोकपाल हर कटौती को पॉलिसी की शर्तों और मदवार बिल से मिलाएँ।|সংস্থা বিলের শুধু একাংশ দিয়েছে। অনুরোধ, লোকপাল প্রতিটি কাটা টাকা পলিসির শর্ত ও বিস্তারিত বিলের সঙ্গে মিলিয়ে দেখুন।'),
  L('The reason for the decision is not clear to me. I request the Ombudsman to ask the insurer for its reason and the policy clause it relies on.|निर्णय की वजह मुझे स्पष्ट नहीं है। अनुरोध है कि लोकपाल कंपनी से वजह और लागू पॉलिसी शर्त माँगें।|সিদ্ধান্তের কারণ আমার কাছে স্পষ্ট নয়। অনুরোধ, লোকপাল সংস্থার কাছে কারণ ও প্রযুক্ত পলিসির ধারা জানতে চান।')
][draftReason]
const ombEnclosures=silent=>[
  t('Copy of my complaint to the insurer, with proof of sending','कंपनी को भेजी शिकायत की कॉपी, भेजने के प्रमाण के साथ','সংস্থাকে পাঠানো অভিযোগের কপি, পাঠানোর প্রমাণসহ'),
  t('The insurer’s decision letter','कंपनी का निर्णय पत्र','সংস্থার সিদ্ধান্তের চিঠি'),
  !silent&&t('The insurer’s reply to my complaint','मेरी शिकायत पर कंपनी का जवाब','আমার অভিযোগে সংস্থার উত্তর'),
  t('Copy of the policy','पॉलिसी की कॉपी','পলিসির কপি'),
  t('Proof of identity and address','पहचान और पते का प्रमाण','পরিচয় ও ঠিকানার প্রমাণ'),
  t('Discharge summary and hospital bills','डिस्चार्ज समरी और अस्पताल के बिल','ডিসচার্জ সামারি ও হাসপাতালের বিল')].filter(Boolean)
function ombudsmanText(c){
  const v=k=>tidy(details[k]||''),blank=(en,hi,bn)=>'['+t(en,hi,bn)+']'
  const silent=c.stage===1,claimed=amounts[0]!==''?Number(amounts[0]):null,paid=amounts[1]!==''?Number(amounts[1]):null
  const disputed=claimed!==null?Math.max(0,claimed-(paid||0)):null
  const day=ms=>ms?new Date(ms).toLocaleDateString(numLang(),{day:'numeric',month:'long',year:'numeric'}):blank('date','तारीख़','তারিখ')
  const insurer=v('insurer')||blank('Insurance company','बीमा कंपनी','বিমা সংস্থা'),claimNo=v('claim')||blank('claim number','दावा संख्या','দাবি নম্বর')
  const sent=day(c.sentOn),reply=day(c.repliedOn),sum=disputed?asMoney(disputed):blank('amount','राशि','অঙ্ক')
  const out=senderLines()
  out.push(t('To','प्रति','প্রাপক'),t('The Insurance Ombudsman','बीमा लोकपाल','বিমা লোকপাল'),officeLine(officeIndex(c)),'')
  out.push(t(`Subject: Complaint against ${insurer}, claim no. ${claimNo}, under the Insurance Ombudsman Rules, 2017`,`विषय: बीमा लोकपाल नियम, 2017 के तहत ${insurer} के विरुद्ध शिकायत, दावा संख्या ${claimNo}`,`বিষয়: বিমা লোকপাল নিয়ম, 2017 অনুযায়ী ${insurer}-এর বিরুদ্ধে অভিযোগ, দাবি নম্বর ${claimNo}`),'')
  const rows=[
    [t('Insurance company','बीमा कंपनी','বিমা সংস্থা'),insurer],
    [t('Policy number','पॉलिसी संख्या','পলিসি নম্বর'),v('policy')||blank('policy number','पॉलिसी संख्या','পলিসি নম্বর')],
    [t('Claim number','दावा संख्या','দাবি নম্বর'),claimNo],
    [t('Policyholder','पॉलिसीधारक','পলিসিধারী'),v('name')||blank('name','नाम','নাম')],
    v('patient')&&[t('Patient','मरीज़','রোগী'),v('patient')],
    v('hospital')&&[t('Hospital','अस्पताल','হাসপাতাল'),v('hospital')],
    (v('admitted')||v('discharged'))&&[t('Admission','भर्ती','ভর্তি'),[v('admitted'),v('discharged')].filter(Boolean).join(t(' to ',' से ',' থেকে '))],
    [t('Complaint sent to insurer','कंपनी को शिकायत भेजी','সংস্থাকে অভিযোগ পাঠানো'),sent],
    [t('Insurer’s reply','कंपनी का जवाब','সংস্থার উত্তর'),silent?t('None received','कोई जवाब नहीं मिला','কোনো উত্তর পাইনি'):reply],
    claimed!==null&&[t('Amount claimed','दावे की राशि','দাবির অঙ্ক'),asMoney(claimed)],
    paid!==null&&[t('Amount paid','भुगतान की गई राशि','প্রদত্ত অঙ্ক'),asMoney(paid)],
    [t('Compensation sought','माँगी गई राशि','চাওয়া অঙ্ক'),sum]].filter(Boolean)
  rows.forEach(([k,x])=>out.push(k+'\t'+x))
  out.push('',t('Dear Sir or Madam,','महोदय/महोदया,','মহাশয়/মহাশয়া,'),'')
  const quoted=v('wording')
  out.push((paid>0?t(`${insurer} paid only part of the above health insurance claim.`,`${insurer} ने उपरोक्त स्वास्थ्य बीमा दावे का केवल एक हिस्सा चुकाया है।`,`${insurer} উপরোক্ত স্বাস্থ্যবিমার দাবির শুধু একাংশ দিয়েছে।`)
    :t(`${insurer} did not pay the above health insurance claim.`,`${insurer} ने उपरोक्त स्वास्थ्य बीमा दावे का भुगतान नहीं किया है।`,`${insurer} উপরোক্ত স্বাস্থ্যবিমার দাবির টাকা দেয়নি।`))
    +(quoted?' '+t('Its letter states: ','उसके पत्र में लिखा है: ','তাদের চিঠিতে লেখা আছে: ')+'“'+quoted+'”'+(/[.!?।…]$/.test(quoted)?'':t('.','।','।')):''),'')
  out.push(silent?t(`I sent a written complaint to the insurer’s Grievance Redressal Officer on ${sent}. One month has passed and I have not received a reply.`,`मैंने ${sent} को कंपनी के शिकायत निवारण अधिकारी को लिखित शिकायत भेजी। एक महीना बीत चुका है और मुझे कोई जवाब नहीं मिला।`,`আমি ${sent} তারিখে সংস্থার অভিযোগ নিষ্পত্তি আধিকারিককে লিখিত অভিযোগ পাঠাই। এক মাস কেটে গেছে, কোনো উত্তর পাইনি।`)
    :c.outcome===1?t(`I sent a written complaint to the insurer’s Grievance Redressal Officer on ${sent}. Its reply of ${reply} settled only part of my claim, and I do not agree with it.`,`मैंने ${sent} को कंपनी के शिकायत निवारण अधिकारी को लिखित शिकायत भेजी। ${reply} के जवाब में दावे का केवल एक हिस्सा माना गया, जिससे मैं सहमत नहीं हूँ।`,`আমি ${sent} তারিখে সংস্থার অভিযোগ নিষ্পত্তি আধিকারিককে লিখিত অভিযোগ পাঠাই। ${reply} তারিখের উত্তরে দাবির শুধু একাংশ মানা হয়েছে, আমি এতে একমত নই।`)
    :t(`I sent a written complaint to the insurer’s Grievance Redressal Officer on ${sent}. It rejected my complaint on ${reply}, and I do not agree with that decision.`,`मैंने ${sent} को कंपनी के शिकायत निवारण अधिकारी को लिखित शिकायत भेजी। कंपनी ने ${reply} को इसे खारिज कर दिया, और मैं इस निर्णय से सहमत नहीं हूँ।`,`আমি ${sent} তারিখে সংস্থার অভিযোগ নিষ্পত্তি আধিকারিককে লিখিত অভিযোগ পাঠাই। সংস্থা ${reply} তারিখে তা খারিজ করেছে, আমি এই সিদ্ধান্তে একমত নই।`),'')
  out.push(t('Grounds of my complaint:','मेरी शिकायत के आधार:','আমার অভিযোগের ভিত্তি:'))
  ;[...supportPoints().points,ombAsk()].forEach((p,i)=>out.push((i+1)+'. '+p))
  out.push('',t(`I request the Ombudsman to direct the insurer to pay ${sum}, and any interest that may be due.`,`अनुरोध है कि लोकपाल कंपनी को ${sum} और देय होने पर ब्याज चुकाने का निर्देश दें।`,`অনুরোধ, লোকপাল সংস্থাকে ${sum} এবং প্রাপ্য হলে সুদ দেওয়ার নির্দেশ দিন।`),'')
  out.push(t('Declaration:','घोषणा:','ঘোষণা:'),
    '1. '+t('This matter is not pending before, and has not been decided by, any court, consumer forum or arbitrator.','यह मामला किसी अदालत, उपभोक्ता आयोग या मध्यस्थ के पास लंबित नहीं है और न ही उनके द्वारा तय किया गया है।','এই বিষয়টি কোনো আদালত, উপভোক্তা ফোরাম বা সালিশের কাছে বিচারাধীন নয় এবং তাদের দ্বারা নিষ্পন্নও হয়নি।'),
    '2. '+t('The facts stated above are true to the best of my knowledge.','ऊपर दिए गए तथ्य मेरी जानकारी के अनुसार सही हैं।','ওপরের তথ্য আমার জানামতে সত্য।'),'')
  out.push(t('Yours faithfully,','सादर,','বিনীত,'),'','','','________________________',v('name')||blank('Name','नाम','নাম'),t('Policyholder','पॉलिसीधारक','পলিসিধারী'),'')
  out.push(t('Enclosures:','संलग्नक:','সংযুক্তি:'));ombEnclosures(silent).forEach((e,i)=>out.push((i+1)+'. '+e))
  return out.join('\n')
}

function ombudsmanPage(){
  const c=myCase(),all=ombOffices(),i=officeIndex(c),o=all[i]
  const [,email,phone]=o?ombudsmen[o.key]:[]
  const disputed=Math.max(0,Number(amounts[0]||0)-Number(amounts[1]||0))
  const names=all.map(x=>L(x.state)+(x.area?' ('+L(x.area)+')':'')+' → '+L(ombudsmen[x.key][0]))
  return frame(0,L('Your Ombudsman complaint|आपकी लोकपाल शिकायत|আপনার লোকপালের অভিযোগ'),L('Written from your saved case. Check every fact and fill in anything in [brackets]. It is free and you do not need a lawyer.|आपके सहेजे मामले से लिखी गई। हर बात जाँचें और [कोष्ठक] वाली जगहें भरें। यह मुफ़्त है और वकील की ज़रूरत नहीं।|আপনার সেভ করা দাবি থেকে লেখা। প্রতিটি তথ্য দেখে নিন এবং [বন্ধনী]-র অংশ পূরণ করুন। এটি বিনামূল্যে, উকিল লাগে না।'),
  `${disputed>OMB_LIMIT?`<div class="notice"><p><b>${L('Above the ₹50 lakh limit|₹50 लाख की सीमा से ज़्यादा|₹50 লাখের সীমার বেশি')}</b></p><p>${L('The Ombudsman can award up to ₹50 lakh. For more than that, ask about the consumer commission.|लोकपाल ₹50 लाख तक का ही फ़ैसला दे सकते हैं। इससे ज़्यादा के लिए उपभोक्ता आयोग के बारे में पूछें।|লোকপাল ₹50 লাখ পর্যন্ত রায় দিতে পারেন। এর বেশি হলে উপভোক্তা কমিশন সম্পর্কে জানুন।')}</p></div>`:''}
  ${c.outcome===1&&c.stage===2?`<div class="notice"><p>${L('Did the insurer pay more after your appeal? Correct the amount paid and the compensation sought in the letter below.|क्या अपील के बाद कंपनी ने और पैसे दिए? नीचे पत्र में मिली राशि और माँगी गई राशि ठीक करें।|আবেদনের পরে সংস্থা কি আরও টাকা দিয়েছে? নিচের চিঠিতে পাওয়া টাকা ও চাওয়া অঙ্ক ঠিক করুন।')}</p></div>`:''}
  ${option('office',L('Where you live, and the office for it|आप कहाँ रहते हैं, और वहाँ का कार्यालय|আপনি কোথায় থাকেন, ও সেখানকার কার্যালয়'),names,i,L('Choose your state|राज्य चुनें|রাজ্য বেছে নিন'))}
  ${blankNote()}<textarea id="letterBody" rows="15" aria-label="${L('Ombudsman complaint|लोकपाल को शिकायत|লোকপালের কাছে অভিযোগ')}"></textarea><div class="printOnly" id="printLetter"></div><p class="disclaimer">${disc()}</p>
  ${a('pdf',icon('down')+L('Download PDF|PDF डाउनलोड करें|PDF ডাউনলোড করুন'),'primary')}
  <div class="buttons">${a('copy',arrayIcon('copy',17)+L('Copy|कॉपी करें|কপি করুন'))}${a('print',L('Print|प्रिंट|প্রিন্ট'))}${a('whatsapp',icon('chat',17)+L('Share on WhatsApp|WhatsApp पर भेजें|WhatsApp-এ পাঠান'))}</div>
  <div class="notice ombHow"><h3>${L('How to file it|कैसे दर्ज करें|কীভাবে জমা দেবেন')}</h3><ol>
  <li>${L('File online on the Council for Insurance Ombudsmen website. Keep your mobile nearby for the one-time code.|बीमा लोकपाल परिषद की वेबसाइट पर ऑनलाइन दर्ज करें। OTP के लिए मोबाइल पास रखें।|বিমা লোকপাল পরিষদের ওয়েবসাইটে অনলাইনে জমা দিন। OTP-র জন্য মোবাইল কাছে রাখুন।')} <a href="https://cioins.co.in/Complaint/Online" target="_blank" rel="noopener">cioins.co.in</a></li>
  <li>${o?L('Or sign the letter and send it to the {c} office:|या पत्र पर हस्ताक्षर करके {c} कार्यालय को भेजें:|অথবা চিঠিতে সই করে {c} কার্যালয়ে পাঠান:').replace('{c}',L(ombudsmen[o.key][0]))+` <b>${esc(email)}</b>${phone?' · '+esc(phone):''}`:L('Or sign the letter and email it to your Ombudsman office. Choose your state above to see it.|या पत्र पर हस्ताक्षर करके अपने लोकपाल कार्यालय को ईमेल करें। पता देखने के लिए ऊपर राज्य चुनें।|অথবা চিঠিতে সই করে আপনার লোকপাল কার্যালয়ে ইমেল করুন। ঠিকানা দেখতে ওপরে রাজ্য বাছুন।')}</li>
  <li>${L('Attach your complaint to the insurer and your ID and address proof. These are required. Add the insurer’s letters, your policy and a photograph too. Online, each file must be a PDF or JPG under 10 MB.|कंपनी को भेजी शिकायत और पहचान व पते का प्रमाण लगाएँ। ये ज़रूरी हैं। कंपनी के पत्र, पॉलिसी और एक फ़ोटो भी जोड़ें। ऑनलाइन हर फ़ाइल 10 MB से छोटी PDF या JPG हो।|সংস্থাকে পাঠানো অভিযোগ এবং পরিচয় ও ঠিকানার প্রমাণ দিন। এগুলি আবশ্যক। সংস্থার চিঠি, পলিসি ও একটি ছবিও দিন। অনলাইনে প্রতিটি ফাইল 10 MB-র কম PDF বা JPG হতে হবে।')}</li></ol>
  <p class="fine">${L('You cannot use the Ombudsman if a court, consumer forum or arbitrator is already handling this matter. Rules checked on cioins.co.in on 20 Dec 2026.|अगर यह मामला पहले से अदालत, उपभोक्ता आयोग या मध्यस्थ के पास है तो लोकपाल के पास नहीं जा सकते। नियम 20 दिसंबर 2026 को cioins.co.in पर जाँचे गए।|বিষয়টি আগে থেকেই আদালত, উপভোক্তা ফোরাম বা সালিশের কাছে থাকলে লোকপালের কাছে যাওয়া যায় না। নিয়ম 20 ডিসেম্বর 2026-এ cioins.co.in-এ যাচাই করা।')}</p></div>`)
}
