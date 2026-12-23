const paths={
 logo:'M8 6h9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4M10 2 6 6l4 4m-1 5 2 2 5-5',
 right:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6 6-6-6 6-6',up:'M12 16V3m-5 5 5-5 5 5M3 15v4c0 1 .9 2 2 2h14a2 2 0 0 0 2-2v-4',down:'M12 3v13m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3',
 shield:'m12 2 8 3v6c0 5-3 9-8 11-5-2-8-6-8-11V5l8-3Zm-3.5 10 2.3 2.4 4.8-5',
 doc:'M13 2H6c-1 0-2 1-2 2v16q0 2 2 2h12q2 0 2-2V9L13 2Zm0 0v7h7M8 13h8m-8 4h5',
 chat:'M21 14q0 4-4 4H9l-6 4V7q0-4 4-4h10q4 0 4 4v7ZM8 9h8m-8 4h5',
 pen:'M18 14v5q0 2-2 2H5q-2 0-2-2V8q0-2 2-2h5m6 0 3 3M9 13 19 3q1-1 2 0t0 3L11 16l-4 1 2-4Z',
 close:'M6 6l12 12M6 18 18 6', external:'M8 16 19 5M9 5h10v10',phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',wide:'M4 3h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M7 22h10m-5-4v4',
 info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 8v5.5M12 7.5v.1',ok:'M4 12l5 5L20 6',add:'M5 12h14M12 5v14',trash:'M3 6h18M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7'}
function icon(k,n=20){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
// ?lang= in the address wins, then the language used last time, then ?app= from the installed app's start address.
const langCodes=['en','hi','bn'],langWish=new URLSearchParams(location.search)
let lastLang=null;try{lastLang=localStorage.getItem('claimback.lang')}catch{}
let lang=Math.max(0,langCodes.indexOf([langWish.get('lang'),lastLang,langWish.get('app')].find(x=>langCodes.includes(x)))),s=0,files=[false,false,false],consent=false,answers=[],qi=0,stage=1,outcome=-1
// Dates and numbers use 0-9 in all three languages, like the amounts and claim numbers.
const numLang=()=>['en-IN','hi-IN','bn-IN-u-nu-latn'][lang]
const t=(...a)=>a[lang], tx=str=>str.split('|')[lang], a=(name,body,cls='',more='')=>'<button type="button" data-act="'+name+'" class="'+cls+'" '+more+'>'+body+'</button>'
const back=()=>t('Back','वापस','ফিরে যান'), next=()=>t('Continue','आगे बढ़ें','এগিয়ে যান'), more=()=>t('How it works','कैसे काम करता है','কীভাবে কাজ করে'), priv=()=>t('Privacy','गोपनीयता','গোপনীয়তা')
const disc=()=>t('This is guidance and drafting help, not legal advice.','यह मार्गदर्शन और पत्र लिखने में मदद है, कानूनी सलाह नहीं।','এটি নির্দেশনা ও চিঠি লেখার সহায়তা, আইনি পরামর্শ নয়।')
const desc=()=>t('Your insurer says it needs a bill listing each medicine and its price.','बीमा कंपनी को ऐसा बिल चाहिए जिसमें हर दवा का नाम और कीमत लिखी हो।','বিমা সংস্থা এমন বিল চাইছে যাতে প্রতিটি ওষুধের নাম ও দাম লেখা আছে।')
const quote='“Non-submission of itemised pharmacy bills.”'
const sample=()=>t('Sample case','उदाहरण','নমুনা দাবি')
const steps=()=>[t('Documents','दस्तावेज़','নথি'),t('Explanation','वजह','ব্যাখ্যা'),t('Questions','सवाल','প্রশ্ন'),t('Appeal letter','अपील पत्र','আবেদনপত্র')]
function frame(n,title,info,content){return `<section class="form"><div class="flex between">${backButton()}<span class="fine">${n?steps()[n-1]+' · '+n+' / 4':s===11?L('Ombudsman complaint|लोकपाल को शिकायत|লোকপালের কাছে অভিযোগ'):s>=7?L('Your appeal|आपकी अपील|আপনার আবেদন')+' · '+(s===10?1:s-6)+' / 3':sample()}</span></div>${n||(s>=7&&s!==11)?'<div class="meter"><i style="width:'+ (n?n*25:100*(s===10?1:s-6)/3)+'%"></i></div>':''}<h1>${title}</h1><p class="lead">${info}</p>${content}</section>`}
const primary=(id,txt,disabled=false)=>a(id,txt,'primary',disabled?'disabled':'')
const items=()=>[t("Use the sample files to preview an explanation.","उदाहरण की फ़ाइलों से वजह देखें।","নমুনা নথি থেকে ব্যাখ্যা দেখুন।"),t("My answers stay in this tab until I clear the sample or reload.","नमूना हटाने या पेज फिर लोड करने तक मेरे जवाब इसी टैब में रहेंगे।","নমুনা মুছলে বা পৃষ্ঠা আবার লোড করলে আমার উত্তর মুছে যাবে।"),t("No appeal will be sent.","कोई अपील नहीं भेजी जाएगी।","কোনও আবেদন পাঠানো হবে না।")]
const li=arr=>'<ul>'+arr.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
function docs(){
let names=[t('Rejection letter','अस्वीकृति पत्र','দাবি বাতিলের চিঠি'),t('Policy document','पॉलिसी दस्तावेज़','পলিসির নথি'),t('Discharge summary','डिस्चार्ज समरी','ডিসচার্জ সামারি')]
const file=i=>a('file'+i,'<span class="tile">'+icon(files[i]?'ok':'up')+'</span><span>'+names[i]+'<small>'+(files[i]?['claim.pdf','policy.pdf','discharge.pdf'][i]:t('Add sample','नमूना जोड़ें','নমুনা যোগ করুন'))+'</small></span><span class="flex teal">'+icon(files[i]?'trash':'add')+'</span>','file '+(i?'':'load'),'aria-pressed="'+files[i]+'"')
return frame(1,t('Add your documents','अपने दस्तावेज़ जोड़ें','আপনার নথি যোগ করুন'),t('Start with the letter explaining the rejection or deduction.','पहले वह पत्र जोड़ें जिसमें दावे को खारिज करने या कटौती की वजह लिखी है।','প্রথমে সেই চিঠি যোগ করুন যেখানে দাবি বাতিল বা টাকা কাটার কারণ দেওয়া হয়েছে।'),
'<div class="example">'+t('Design preview · Sample files only. No uploads.','डिज़ाइन का नमूना · यहाँ केवल उदाहरण की फ़ाइलें हैं।','ডিজাইন প্রিভিউ · শুধু নমুনা ফাইল। আপলোড হবে না।')+'</div>'+file(0)+'<div class="fine">PDF, JPG, PNG, WEBP · '+t('10 MB per file','हर फ़ाइल 10 MB तक','প্রতি ফাইল 10 MB পর্যন্ত')+'</div><details '+(files[1]||files[2]?'open':'')+'><summary>'+t('Add supporting documents (optional)','अन्य दस्तावेज़ जोड़ें (वैकल्पिक)','আরও নথি যোগ করুন (ঐচ্ছিক)')+'</summary>'+file(1)+file(2)+'</details><div class="panel"><label class="check flex"><input type="checkbox" id="agree" '+(consent?'checked':'')+'><span><b>'+t('I agree to the following','मैं इन बातों से सहमत हूँ','আমি নিচের শর্তে সম্মত')+'</b>'+li(items())+'</span></label></div>'+primary('read',t('Explain my letter','मेरा पत्र समझाएँ','চিঠিটি বুঝিয়ে দিন'),!(consent&&files[0]))+a('blur',t('Preview a blurry photo','धुंधली फ़ोटो का उदाहरण देखें','অস্পষ্ট ছবির উদাহরণ দেখুন'),'link'))
}
function fallback(){return frame(1,t('We couldn’t read the reason','वजह साफ़ नहीं दिख रही','কারণটি পড়া যায়নি'),t('Try a clearer photo or type the sentence that explains why the claim was denied.','साफ़ फ़ोटो के साथ फिर कोशिश करें या पत्र में लिखी वजह टाइप करें।','স্পষ্ট ছবি দিন অথবা চিঠিতে লেখা কারণটি টাইপ করুন।'),'<div class="panel"><b>'+t('Reason from your letter','पत्र में लिखी वजह','চিঠিতে লেখা কারণ')+'</b><p class="quote2" lang="en">'+quote+'</p><div class="fine">'+t('Example of a manually entered reason','उदाहरण का वाक्य','প্রিভিউয়ের জন্য নমুনা বাক্য')+'</div></div>'+primary('read',t('Use this sample text','यह वाक्य इस्तेमाल करें','এই নমুনা ব্যবহার করুন'))+a('docs',t('Try another photo','दूसरी फ़ोटो चुनें','অন্য ছবি দিন'),'link'))}
const qs=()=>[
 ['What was the claim amount?|कितनी राशि का दावा किया था?|কত টাকার দাবি করেছিলেন?', '₹18,400|₹18,400|₹18,400','₹22,500|₹22,500|₹22,500'],
 ['How much did the insurer pay?|बीमा कंपनी ने कितने रुपये दिए?|বিমা সংস্থা কত টাকা দিয়েছে?', '₹0|₹0|₹0','₹12,000|₹12,000|₹12,000'],
 ['Do you have the pharmacy bill now?|क्या आपके पास अभी दवा का बिल है?|ওষুধের বিল কি এখন আপনার কাছে আছে?'],
 ['Did you send a copy with the claim?|क्या आपने दावे के साथ बिल की कॉपी भेजी थी?|দাবির সঙ্গে কি বিলের কপি পাঠিয়েছিলেন?'],
 ['Did the insurer confirm receiving the bill?|क्या बीमा कंपनी ने बिल मिलने की पुष्टि की थी?|বিমা সংস্থা কি বিল পাওয়ার কথা জানিয়েছে?']
].map(r=>(r.length===1?[...r,'Yes|हाँ|হ্যাঁ','No|नहीं|না','I’m not sure|पता नहीं|নিশ্চিত নই']:r).map(tx))
const rating=()=>answers[2]===0&&answers[3]===0&&answers[4]===0?'<b class="result y">'+t('Better supported','अच्छे सबूत','প্রমাণ আছে')+'</b>':'<b class="result">'+t('Possible','संभव','সম্ভাবনা আছে')+'</b>'
function explain(){let done=answers.length>=5
return frame(2,t('The insurer needs a detailed bill','बीमा कंपनी को पूरा बिल चाहिए','বিমা সংস্থা বিস্তারিত বিল চাইছে'),sample()+' · CB-1082',
'<div class="panel"><p class="fine">'+t('From your letter','आपके पत्र से','আপনার চিঠি থেকে')+'</p><div class="quote2" lang="en">'+quote+'</div><h3>'+t('What it means','इसका मतलब','এর মানে')+'</h3><p>'+desc()+'</p></div><div class="notice"><div class="flex between"><b>'+t('Grounds for appeal','अपील का आधार','আবেদনের ভিত্তি')+'</b>'+rating()+'</div><p>'+(answers[2]===0?t('You have the bill the insurer requested. Check that it lists the medicines and prices before attaching it.','माँगा गया बिल आपके पास है। संलग्न करने से पहले हर दवा का नाम और कीमत जाँच लें।','চাওয়া বিলটি আপনার কাছে আছে। পাঠানোর আগে প্রতিটি ওষুধের নাম ও দাম মিলিয়ে নিন।'):t('Ask the pharmacy for an itemised bill. If you already sent it, look for proof of delivery.','दवा की दुकान से पूरा बिल माँगें। अगर भेज चुके हैं तो उसकी रसीद ढूँढें।','দোকানে প্রতিটি ওষুধের নাম ও দামসহ বিল চান। আগেই পাঠিয়ে থাকলে তার প্রমাণ খুঁজুন।'))+'</p></div><p class="disclaimer">'+disc()+'</p>'+primary(done?'letter':'quiz',done?t('Review my letter','मेरा पत्र देखें','আমার চিঠি দেখুন'):t('Answer 5 short questions','5 छोटे सवालों के जवाब दें','5টি ছোট প্রশ্নের উত্তর দিন'))+(done?a('quiz',t('Check answers','जवाब जाँचें','উত্তর দেখুন'),'link'):''))}
function quiz(){let q=qs()[qi];return frame(3,q[0],sample()+' · '+(qi+1)+' / 5',q.slice(1).map((x,i)=>'<label class="choice"><input name="answer" type="radio" value="'+i+'" '+(answers[qi]===i?'checked':'')+'>'+x+'</label>').join('')+primary('continue',qi===4?t('Review explanation','वजह देखें','ব্যাখ্যা দেখুন'):next(),answers[qi]===undefined))}
function letterText(){
let amt=qs()[0][(answers[0]||0)+1],paid=qs()[1][(answers[1]||0)+1]
return t(`To the Grievance Redressal Officer

Request for review of health claim CB-1082

Dear Sir or Madam,

I submitted a claim for ${amt}. The amount paid was ${paid}. Your letter refers to missing itemised pharmacy bills.

${answers[2]===0?'I can now provide the pharmacy bill. Please confirm whether it meets your requirements.':'Please specify which details you need on the pharmacy bill and how I can provide them.'}

Please review the claim and any supporting documents. If any part remains unpaid, please explain the reason and identify the relevant policy clause in writing.

Yours faithfully,
A. Sen`,`प्रति, शिकायत निवारण अधिकारी

स्वास्थ्य बीमा दावे CB-1082 की पुनः जाँच का अनुरोध

महोदय/महोदया,

मेरा दावा ${amt} का था और मुझे ${paid} मिले। आपके पत्र में दवाओं के विस्तृत बिल न मिलने की बात कही गई है।

${answers[2]===0?'दवाओं का बिल अब मेरे पास है। कृपया पुष्टि करें कि बिल में ज़रूरी जानकारी है।':'कृपया बताएँ कि बिल में कौन-सी जानकारी होनी चाहिए और इसे कैसे भेजना है।'}

कृपया दावे और दस्तावेज़ों पर फिर से विचार करें। यदि कोई राशि अब भी नहीं दी जा सकती है, तो लिखित में वजह और पॉलिसी की संबंधित शर्त बताएँ।

सादर,
ए. सेन`,`প্রাপক, অভিযোগ নিষ্পত্তি আধিকারিক

স্বাস্থ্যবিমার দাবি CB-1082 পুনর্বিবেচনার অনুরোধ

মহাশয়/মহাশয়া,

আমি ${amt} দাবি করেছিলাম এবং ${paid} পেয়েছি। আপনাদের চিঠিতে ওষুধের বিস্তারিত বিল না পাওয়ার কথা জানানো হয়েছে।

${answers[2]===0?'ওষুধের বিল এখন আমার কাছে আছে। তাতে প্রয়োজনীয় তথ্য আছে কি না জানাবেন।':'বিলে কোন তথ্য প্রয়োজন এবং কীভাবে বিল পাঠাব তা জানাবেন।'}

দয়া করে দাবি ও নথি আবার যাচাই করুন। কোনও অর্থ অপরিশোধিত থাকলে তার কারণ ও পলিসির প্রযোজ্য ধারা লিখিতভাবে জানান।

ধন্যবাদান্তে,
এ. সেন`)
}
function letter(){return frame(4,t('Your appeal letter','आपका अपील पत्र','আপনার আবেদনপত্র'),t('Check the details before sending it to your insurer.','बीमा कंपनी को भेजने से पहले विवरण जाँचें।','বিমা সংস্থাকে পাঠানোর আগে তথ্য মিলিয়ে নিন।'),
'<div class="example">'+sample()+' · '+t('For preview only. Do not send.','सिर्फ़ उदाहरण है। इसे न भेजें।','শুধু নমুনা। পাঠাবেন না।')+'</div><article class="letter panel"><p>'+letterText()+'</p></article><p class="disclaimer">'+disc()+'</p>'+a('download',icon('down')+t('Download sample letter','नमूना पत्र डाउनलोड करें','নমুনা চিঠি ডাউনলোড করুন'),'primary')+'<div class="buttons flex">'+a('print',t('Print / Save PDF','प्रिंट करें / PDF बनाएँ','প্রিন্ট / PDF তৈরি করুন'))+a('quiz',t('Edit answers','जवाब बदलें','উত্তর বদলান'))+'</div><details><summary>'+t('Where to send it and what to attach','कहाँ भेजें और क्या लगाएँ','কোথায় পাঠাবেন ও কী দেবেন')+'</summary><p>'+t('Use the grievance officer address on your insurer’s website. Attach the decision letter, the itemised bill if available and any proof you sent it.','बीमा कंपनी की वेबसाइट पर दिए शिकायत अधिकारी के पते पर भेजें। निर्णय पत्र, उपलब्ध बिल और उसे भेजने का प्रमाण साथ लगाएँ।','বিমা সংস্থার ওয়েবসাইটে দেওয়া অভিযোগ নিষ্পত্তি আধিকারিকের ঠিকানায় পাঠান। সিদ্ধান্তের চিঠি, বিস্তারিত বিল ও তা পাঠানোর প্রমাণ থাকলে সঙ্গে দিন।')+'</p></details>'+a('contacts',t('Insurer & ombudsman contacts','कंपनी और लोकपाल के संपर्क','সংস্থা ও লোকপালের যোগাযোগ'),'outline')+a('track',t('Preview saved case & reminders','सहेजे गए मामले और रिमाइंडर का उदाहरण','সেভ করা দাবি ও রিমাইন্ডারের নমুনা'),'outline')+'<p class="fine">'+t('When you draft your own appeal, it is saved in this browser so you can track it. No sign-in needed.','अपनी अपील बनाने पर वह इसी ब्राउज़र में सहेजी जाती है ताकि आप उसकी स्थिति देख सकें। लॉग इन की ज़रूरत नहीं।','নিজের আবেদন তৈরি করলে তা এই ব্রাউজারে সেভ থাকে, যাতে অবস্থা দেখতে পারেন। সাইন ইন লাগে না।')+'</p>')}
const outcomes=()=>[t('Paid in full','पूरा भुगतान','পুরো টাকা পেয়েছি'),t('Partly paid','कुछ भुगतान','কিছু টাকা পেয়েছি'),t('Rejected','खारिज','বাতিল')]
function modal(title,html,cls='glassSheet'){dlg.className=cls;dlg.innerHTML='<div class="flex between"><h2 id="heading">'+title+'</h2>'+a('close',icon('close'),'close','aria-label="'+t('Close','बंद करें','বন্ধ করুন')+'"')+'</div>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function download(){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF'+sample()+' · CB-1082\n\n'+letterText()+'\n\n—\n'+disc()],{type:'text/plain;charset=utf-8'}));link.download='ClaimBack-Sample-'+root.lang+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}

