// Grievance contacts. Sources, checked 19 Dec 2026:
// - Insurer GRO emails: Council for Insurance Ombudsmen, https://cioins.co.in/GRONonLife
// - Ombudsman offices, emails, phones and jurisdictions: https://cioins.co.in/Ombudsman
// - IRDAI Bima Bharosa: https://policyholder.gov.in/web/guest/grievance-redressal-mechanism1
// Contacts change. Re-check these pages before relying on them.
const contactsChecked='19 Dec 2026'
const insurers=[
 ['Acko General Insurance','gro@acko.com'],
 ['Aditya Birla Health Insurance','gro.healthinsurance@adityabirlacapital.com'],
 ['Bajaj General Insurance (Bajaj Allianz)','ggro@bajajgeneral.com'],
 ['Care Health Insurance (Religare)','gro@careinsurance.com'],
 ['Cholamandalam MS General Insurance','gro@cholams.murugappa.com'],
 ['Galaxy Health Insurance','gro@galaxyhealth.com'],
 ['Generali Central Insurance (Future Generali)','gcigro@generalicentral.com'],
 ['Go Digit General Insurance','gro@godigit.com'],
 ['HDFC ERGO General Insurance','gro@hdfcergo.com'],
 ['ICICI Lombard General Insurance','gro@icicilombard.com'],
 ['IFFCO-Tokio General Insurance','gro@iffcotokio.co.in'],
 ['IndusInd General Insurance (Reliance General)','legalclaimshelpdesk@indusindinsurance.com'],
 ['Kiwi General Insurance','GRO@kiwiinsurance.com'],
 ['Kotak General Insurance','grievanceofficer@kotak.com'],
 ['Liberty General Insurance','gro@libertyinsurance.in'],
 ['Magma General Insurance','gro@magmainsurance.com'],
 ['ManipalCigna Health Insurance','gro@manipalcigna.com'],
 ['Narayana Health Insurance','gro@narayanahealth.insurance'],
 ['National Insurance','griho@nic.co.in'],
 ['Navi General Insurance','gro@navi.com'],
 ['New India Assurance','gro.io@newindia.co.in'],
 ['Niva Bupa Health Insurance (Max Bupa)','gro@nivabupa.com'],
 ['Oriental Insurance','gro@orientalinsurance.co.in'],
 ['Raheja QBE General Insurance','grievancehead@rahejaqbe.com'],
 ['Royal Sundaram General Insurance','GRO@royalsundaram.in'],
 ['SBI General Insurance','gro@sbigeneral.in'],
 ['Shriram General Insurance','gro@shriramgi.com'],
 ['Star Health and Allied Insurance','gro@starhealth.in'],
 ['Tata AIG General Insurance','gro@tataaig.com'],
 ['United India Insurance','gro@uiic.co.in'],
 ['Universal Sompo General Insurance','gro@universalsompo.com'],
 ['Zuno General Insurance (Edelweiss)','grievanceofficer@hizuno.com']
]
// Office key: [name, email, phone]
const ombudsmen={
 ahmedabad:['Ahmedabad|अहमदाबाद|আমেদাবাদ','oio.ahmedabad@cioins.co.in','079-25501201'],
 bengaluru:['Bengaluru|बेंगलुरु|বেঙ্গালুরু','oio.bengaluru@cioins.co.in','080-26652048'],
 bhopal:['Bhopal|भोपाल|ভোপাল','oio.bhopal@cioins.co.in','0755-2769201'],
 bhubaneswar:['Bhubaneswar|भुवनेश्वर|ভুবনেশ্বর','oio.bhubaneswar@cioins.co.in','0674-2596461'],
 chandigarh:['Chandigarh|चंडीगढ़|চণ্ডীগড়','oio.chandigarh@cioins.co.in','0172-2706468'],
 chennai:['Chennai|चेन्नई|চেন্নাই','oio.chennai@cioins.co.in','044-24333668'],
 delhi:['Delhi|दिल्ली|দিল্লি','oio.delhi@cioins.co.in','011-46013992'],
 guwahati:['Guwahati|गुवाहाटी|গুয়াহাটি','oio.guwahati@cioins.co.in','0361-2632204'],
 hyderabad:['Hyderabad|हैदराबाद|হায়দরাবাদ','oio.hyderabad@cioins.co.in','040-23312122'],
 jaipur:['Jaipur|जयपुर|জয়পুর','oio.jaipur@cioins.co.in','0141-2740363'],
 kochi:['Kochi|कोच्चि|কোচি','oio.ernakulam@cioins.co.in','0484-2358759'],
 kolkata:['Kolkata|कोलकाता|কলকাতা','oio.kolkata@cioins.co.in','033-22124339'],
 lucknow:['Lucknow|लखनऊ|লখনউ','oio.lucknow@cioins.co.in','0522-2231330'],
 mumbai:['Mumbai|मुंबई|মুম্বাই','oio.mumbai@cioins.co.in','022-69038821'],
 noida:['Noida|नोएडा|নয়ডা','oio.noida@cioins.co.in','0120-2514252'],
 patna:['Patna|पटना|পাটনা','oio.patna@cioins.co.in','0612-2547068'],
 pune:['Pune|पुणे|পুনে','oio.pune@cioins.co.in','020-41312555'],
 thane:['Thane|ठाणे|থানে','oio.thane@cioins.co.in','']
}
// State: [name, [[office, area note], ...]]. An empty note means the whole state.
const westUP='Agra, Aligarh, Amroha, Bagpat, Bareilly, Bijnor, Budaun, Bulandshahr, Etah, Etawah, Farrukhabad, Firozabad, Gautam Buddh Nagar, Ghaziabad, Hapur, Hardoi, Hathras, Kannauj, Kasganj, Mainpuri, Mathura, Meerut, Moradabad, Muzaffarnagar, Pilibhit, Auraiya, Rampur, Saharanpur, Sambhal, Shahjahanpur, Shamli'
const states=[
 ['Andaman and Nicobar Islands|अंडमान और निकोबार द्वीप समूह|আন্দামান ও নিকোবর দ্বীপপুঞ্জ',[['kolkata','']]],
 ['Andhra Pradesh|आंध्र प्रदेश|অন্ধ্রপ্রদেশ',[['hyderabad','']]],
 ['Arunachal Pradesh|अरुणाचल प्रदेश|অরুণাচল প্রদেশ',[['guwahati','']]],
 ['Assam|असम|অসম',[['guwahati','']]],
 ['Bihar|बिहार|বিহার',[['patna','']]],
 ['Chandigarh|चंडीगढ़|চণ্ডীগড়',[['chandigarh','']]],
 ['Chhattisgarh|छत्तीसगढ़|ছত্তিশগড়',[['bhopal','']]],
 ['Dadra and Nagar Haveli and Daman and Diu|दादरा और नगर हवेली और दमन और दीव|দাদরা ও নগর হাভেলি এবং দমন ও দিউ',[['ahmedabad','']]],
 ['Delhi|दिल्ली|দিল্লি',[['delhi','']]],
 ['Goa|गोवा|গোয়া',[['pune','']]],
 ['Gujarat|गुजरात|গুজরাট',[['ahmedabad','']]],
 ['Haryana|हरियाणा|হরিয়ানা',[['delhi','Gurugram, Faridabad, Sonepat, Bahadurgarh'],['chandigarh','Rest of Haryana|बाकी हरियाणा|হরিয়ানার বাকি অংশ']]],
 ['Himachal Pradesh|हिमाचल प्रदेश|হিমাচল প্রদেশ',[['chandigarh','']]],
 ['Jammu and Kashmir|जम्मू और कश्मीर|জম্মু ও কাশ্মীর',[['chandigarh','']]],
 ['Jharkhand|झारखंड|ঝাড়খণ্ড',[['patna','']]],
 ['Karnataka|कर्नाटक|কর্ণাটক',[['bengaluru','']]],
 ['Kerala|केरल|কেরালা',[['kochi','']]],
 ['Ladakh|लद्दाख|লাদাখ',[['chandigarh','']]],
 ['Lakshadweep|लक्षद्वीप|লাক্ষাদ্বীপ',[['kochi','']]],
 ['Madhya Pradesh|मध्य प्रदेश|মধ্যপ্রদেশ',[['bhopal','']]],
 ['Maharashtra|महाराष्ट्र|মহারাষ্ট্র',[['mumbai','Mumbai, except the wards below|मुंबई, नीचे दिए वार्ड छोड़कर|মুম্বাই, নিচের ওয়ার্ডগুলি বাদে'],['thane','Thane, Navi Mumbai, Palghar, Raigad, and Mumbai wards M/East, M/West, N, S and T|ठाणे, नवी मुंबई, पालघर, रायगढ़ और मुंबई के M/East, M/West, N, S, T वार्ड|থানে, নবী মুম্বাই, পালঘর, রায়গড় এবং মুম্বাইয়ের M/East, M/West, N, S, T ওয়ার্ড'],['pune','Rest of Maharashtra|बाकी महाराष्ट्र|মহারাষ্ট্রের বাকি অংশ']]],
 ['Manipur|मणिपुर|মণিপুর',[['guwahati','']]],
 ['Meghalaya|मेघालय|মেঘালয়',[['guwahati','']]],
 ['Mizoram|मिज़ोरम|মিজোরাম',[['guwahati','']]],
 ['Nagaland|नागालैंड|নাগাল্যান্ড',[['guwahati','']]],
 ['Odisha|ओडिशा|ওড়িশা',[['bhubaneswar','']]],
 ['Puducherry|पुडुचेरी|পুদুচেরি',[['chennai','Puducherry, Karaikal'],['hyderabad','Yanam'],['kochi','Mahe']]],
 ['Punjab|पंजाब|পাঞ্জাব',[['chandigarh','']]],
 ['Rajasthan|राजस्थान|রাজস্থান',[['jaipur','']]],
 ['Sikkim|सिक्किम|সিকিম',[['kolkata','']]],
 ['Tamil Nadu|तमिलनाडु|তামিলনাড়ু',[['chennai','']]],
 ['Telangana|तेलंगाना|তেলেঙ্গানা',[['hyderabad','']]],
 ['Tripura|त्रिपुरा|ত্রিপুরা',[['guwahati','']]],
 ['Uttar Pradesh|उत्तर प्रदेश|উত্তরপ্রদেশ',[['noida',westUP],['lucknow','Other districts, including Lucknow, Kanpur, Prayagraj, Varanasi and Gorakhpur|बाकी ज़िले, जैसे लखनऊ, कानपुर, प्रयागराज, वाराणसी, गोरखपुर|বাকি জেলা, যেমন লখনউ, কানপুর, প্রয়াগরাজ, বারাণসী, গোরখপুর']]],
 ['Uttarakhand|उत्तराखंड|উত্তরাখণ্ড',[['noida','']]],
 ['West Bengal|पश्चिम बंगाल|পশ্চিমবঙ্গ',[['kolkata','']]]
]
let contactPick={insurer:-1,state:-1}
// "Get help" contact. Leave both empty to hide the button.
const HELP={whatsapp:'',email:''}
// Extra dropdown choices after the real lists.
const NOT_LISTED=()=>insurers.length,NOT_SURE_INSURER=()=>insurers.length+1,NOT_SURE_STATE=()=>states.length
// Guess the state from the typed address: a state name first, then the PIN code's first digits.
const pinStates=[['744','Andaman'],['737','Sikkim'],['682','Lakshadweep'],['605','Puducherry'],['403','Goa'],['396','Dadra'],['194','Ladakh'],['160','Chandigarh'],
 ['790','Arunachal'],['791','Arunachal'],['792','Arunachal'],['793','Meghalaya'],['794','Meghalaya'],['795','Manipur'],['796','Mizoram'],['797','Nagaland'],['798','Nagaland'],['799','Tripura'],
 ['246','Uttarakhand'],['248','Uttarakhand'],['249','Uttarakhand'],['262','Uttarakhand'],['263','Uttarakhand'],
 ['814','Jharkhand'],['815','Jharkhand'],['816','Jharkhand'],['822','Jharkhand'],['825','Jharkhand'],['826','Jharkhand'],['827','Jharkhand'],['828','Jharkhand'],['829','Jharkhand'],['831','Jharkhand'],['832','Jharkhand'],['833','Jharkhand'],['834','Jharkhand'],['835','Jharkhand'],
 ['11','Delhi'],['12','Haryana'],['13','Haryana'],['14','Punjab'],['15','Punjab'],['16','Punjab'],['17','Himachal'],['18','Jammu'],['19','Jammu'],
 ['20','Uttar Pradesh'],['21','Uttar Pradesh'],['22','Uttar Pradesh'],['23','Uttar Pradesh'],['24','Uttar Pradesh'],['25','Uttar Pradesh'],['26','Uttar Pradesh'],['27','Uttar Pradesh'],['28','Uttar Pradesh'],
 ['30','Rajasthan'],['31','Rajasthan'],['32','Rajasthan'],['33','Rajasthan'],['34','Rajasthan'],['36','Gujarat'],['37','Gujarat'],['38','Gujarat'],['39','Gujarat'],
 ['40','Maharashtra'],['41','Maharashtra'],['42','Maharashtra'],['43','Maharashtra'],['44','Maharashtra'],['45','Madhya'],['46','Madhya'],['47','Madhya'],['48','Madhya'],['49','Chhattisgarh'],
 ['50','Telangana'],['51','Andhra'],['52','Andhra'],['53','Andhra'],['56','Karnataka'],['57','Karnataka'],['58','Karnataka'],['59','Karnataka'],
 ['60','Tamil'],['61','Tamil'],['62','Tamil'],['63','Tamil'],['64','Tamil'],['67','Kerala'],['68','Kerala'],['69','Kerala'],
 ['70','West Bengal'],['71','West Bengal'],['72','West Bengal'],['73','West Bengal'],['74','West Bengal'],['75','Odisha'],['76','Odisha'],['77','Odisha'],['78','Assam'],
 ['80','Bihar'],['81','Bihar'],['82','Bihar'],['83','Bihar'],['84','Bihar'],['85','Bihar']]
const stateIndex=name=>states.findIndex(x=>x[0].split('|')[0].toLowerCase().startsWith(name.toLowerCase()))
function guessState(address){
  const a=(address||'').toLowerCase()
  if(!a)return -1
  const named=states.findIndex(x=>{const n=x[0].split('|')[0].toLowerCase();return new RegExp('\\b'+n.replace(/ /g,'\\s+')+'\\b').test(a)})
  if(named>=0)return named
  if(/\borissa\b/.test(a))return stateIndex('Odisha')
  if(/\bnew delhi\b/.test(a))return stateIndex('Delhi')
  const pin=(a.match(/\b(\d{3})\s?(\d{3})\b/)||[]).slice(1).join('')
  if(!pin)return -1
  const hit=pinStates.find(([p])=>pin.startsWith(p))
  return hit?stateIndex(hit[1]):-1
}
// Guess the insurer from what the user typed in the claim form.
function guessInsurer(typed){
  const t=(typed||'').toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!['insurance','general','health','company','limited','ltd','the','and','allied'].includes(w))
  if(!t.length)return -1
  let best=-1,score=0
  insurers.forEach(([name],i)=>{const n=name.toLowerCase();const hits=t.filter(w=>n.includes(w)).length;if(hits>score){score=hits;best=i}})
  return best
}
function letterSubject(){
  const claim=(details.claim||'').trim()
  return t('Request for review of health claim','स्वास्थ्य बीमा दावे की पुनः जाँच का अनुरोध','স্বাস্থ্যবিমার দাবি পুনর্বিবেচনার অনুরোধ')+(claim?' '+claim:'')
}
// The glass dropdown, used in this popup and on the Ombudsman page.
const option=(kind,label,list,sel,blank)=>`<div class="ddField"><span id="dd-${kind}-label">${label}</span><div class="dropdown" data-dd="${kind}"><button type="button" id="dd-${kind}" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="dd-${kind}-label dd-${kind}" class="${sel<0?'empty':''}"><span>${esc(sel<0?blank:list[sel])}</span>${arrayIcon('down',16)}</button><ul role="listbox" aria-labelledby="dd-${kind}-label" tabindex="-1" hidden>${list.map((name,k)=>`<li role="option" id="dd-${kind}-${k}" data-value="${k}" aria-selected="${k===sel}">${esc(name)}${k===sel?icon('ok',16):''}</li>`).join('')}</ul></div></div>`
function contactsBody(text){
  const i=contactPick.insurer,st=contactPick.state
  let html=`<p>${L('Send your letter to your insurer’s Grievance Redressal Officer first. If they do not reply within 30 days, or you disagree with the reply, you can complain to the Insurance Ombudsman for free within one year.|पहले बीमा कंपनी के शिकायत निवारण अधिकारी (GRO) को पत्र भेजें। 30 दिन में जवाब न मिले या जवाब से असहमत हों, तो एक साल के अंदर बीमा लोकपाल को मुफ़्त शिकायत कर सकते हैं।|প্রথমে বিমা সংস্থার অভিযোগ নিষ্পত্তি আধিকারিককে (GRO) চিঠি পাঠান। 30 দিনে উত্তর না পেলে বা উত্তরে অসন্তুষ্ট হলে এক বছরের মধ্যে বিনামূল্যে বিমা লোকপালের কাছে অভিযোগ করতে পারেন।')}</p>
  ${option('insurer',L('Your insurer|आपकी बीमा कंपनी|আপনার বিমা সংস্থা'),[...insurers.map(x=>x[0]),L('My insurer isn’t listed|मेरी कंपनी सूची में नहीं है|আমার সংস্থা তালিকায় নেই'),L('I’m not sure|पक्का नहीं पता|নিশ্চিত নই')],i,L('Choose your insurer|कंपनी चुनें|সংস্থা বেছে নিন'))}`
  const fromLetter=(details.groEmail||'').trim(),fromAddress=(details.groAddress||'').trim()
  const mailto=email=>`mailto:${email}?subject=${encodeURIComponent(letterSubject())}${text?'&body='+encodeURIComponent(text):''}`
  if(fromLetter||fromAddress)html+=`<div class="notice contactCard"><p class="fine">${L('Printed on your insurer’s letter|आपकी कंपनी के पत्र पर छपा|আপনার সংস্থার চিঠিতে ছাপা')}</p>${fromLetter?`<p><b>${esc(fromLetter)}</b></p>`:''}${fromAddress?`<p>${esc(fromAddress)}</p>`:''}${/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(fromLetter)?`<a class="outline" href="${esc(mailto(fromLetter))}">${L('Email my letter to this address|यह पत्र इस पते पर ईमेल करें|এই ঠিকানায় চিঠি ইমেল করুন')}</a>`:''}</div>`
  if(i>=insurers.length){
    html+=`<div class="notice contactCard"><p><b>${i===NOT_LISTED()?L('Find your insurer’s grievance contact|अपनी कंपनी का शिकायत संपर्क खोजें|আপনার সংস্থার অভিযোগের যোগাযোগ খুঁজুন'):L('Not sure who your insurer is?|पक्का नहीं कि बीमा कंपनी कौन है?|বিমা সংস্থা কে, নিশ্চিত নন?')}</b></p>${li(i===NOT_LISTED()?[
      L('Look on the rejection letter or the policy for “Grievance Redressal Officer” or “Grievance cell”. The email and address are usually printed there.|अस्वीकृति पत्र या पॉलिसी पर “Grievance Redressal Officer” या “Grievance cell” देखें। ईमेल और पता आम तौर पर वहीं छपा होता है।|বাতিলের চিঠি বা পলিসিতে “Grievance Redressal Officer” বা “Grievance cell” খুঁজুন। ইমেল ও ঠিকানা সাধারণত সেখানে ছাপা থাকে।'),
      L('Or open the insurer’s website and search for “grievance”.|या कंपनी की वेबसाइट पर “grievance” खोजें।|অথবা সংস্থার ওয়েবসাইটে “grievance” খুঁজুন।'),
      L('Still stuck? Complain on IRDAI’s Bima Bharosa portal, which sends it to the insurer for you.|फिर भी न मिले तो IRDAI के बीमा भरोसा पोर्टल पर शिकायत करें, वह इसे कंपनी तक पहुँचाता है।|তবুও না পেলে IRDAI-এর বিমা ভরসা পোর্টালে অভিযোগ করুন, সেটি সংস্থার কাছে পৌঁছে দেয়।')]:[
      L('The insurer’s name is at the top of the rejection letter and on the policy or the health card.|कंपनी का नाम अस्वीकृति पत्र के ऊपर, पॉलिसी पर या हेल्थ कार्ड पर होता है।|সংস্থার নাম বাতিলের চিঠির ওপরে, পলিসিতে বা হেলথ কার্ডে থাকে।'),
      L('If the policy came through your employer or bank, ask them which insurer it is with.|अगर पॉलिसी नौकरी या बैंक से मिली है, तो उनसे कंपनी का नाम पूछें।|পলিসি অফিস বা ব্যাংকের মাধ্যমে হলে তাদের কাছে সংস্থার নাম জিজ্ঞেস করুন।'),
      L('You can also call the free IRDAI helpline, 155255, for help.|मदद के लिए IRDAI की मुफ़्त हेल्पलाइन 155255 पर कॉल करें।|সাহায্যের জন্য IRDAI-এর বিনামূল্যের হেল্পলাইন 155255-এ ফোন করুন।')])}<p class="fine"><a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener">bimabharosa.irdai.gov.in</a> · ${L('Helpline|हेल्पलाइन|হেল্পলাইন')} <a href="tel:155255">155255</a> / <a href="tel:18004254732">1800 4254 732</a></p></div>`
  }else if(i>=0){
    const email=insurers[i][1],mail=mailto(email)
    html+=`<div class="notice contactCard"><p class="fine">${L('Grievance Redressal Officer|शिकायत निवारण अधिकारी|অভিযোগ নিষ্পত্তি আধিকারিক')}</p><p><b>${esc(email)}</b></p><a class="outline" href="${esc(mail)}">${L('Email my letter to this address|यह पत्र इस पते पर ईमेल करें|এই ঠিকানায় চিঠি ইমেল করুন')}</a><p class="fine">${L('Attach the decision letter, bills and other documents to the email before sending.|भेजने से पहले ईमेल में फ़ैसले का पत्र, बिल और दूसरे दस्तावेज़ जोड़ें।|পাঠানোর আগে ইমেলে সিদ্ধান্তের চিঠি, বিল ও অন্য নথি যোগ করুন।')}</p></div>`
  }
  html+=sendGuide()+`<h3 class="sendHead">${L('If the insurer says no|अगर कंपनी मना करे|সংস্থা না বললে')}</h3>`+option('state',L('Your state|आपका राज्य|আপনার রাজ্য'),[...states.map(x=>L(x[0])),L('I’m not sure|पक्का नहीं पता|নিশ্চিত নই')],st,L('Choose your state|राज्य चुनें|রাজ্য বেছে নিন'))
  if(st===NOT_SURE_STATE()){
    html+=`<div class="notice contactCard"><p>${L('Choose the state where you live now. If you are unsure, file online: the Ombudsman’s website asks for your address and sends the complaint to the right office.|वह राज्य चुनें जहाँ आप अभी रहते हैं। पक्का न हो तो ऑनलाइन शिकायत करें: लोकपाल की वेबसाइट आपका पता पूछकर शिकायत सही कार्यालय भेज देती है।|যে রাজ্যে এখন থাকেন সেটি বেছে নিন। নিশ্চিত না হলে অনলাইনে অভিযোগ করুন: লোকপালের ওয়েবসাইট আপনার ঠিকানা জেনে সঠিক অফিসে পাঠায়।')}</p><p class="fine"><a href="https://cioins.co.in/Complaint/Online" target="_blank" rel="noopener">cioins.co.in</a> · ${L('Helpline|हेल्पलाइन|হেল্পলাইন')} <a href="tel:155255">155255</a></p></div>`
  }else if(st>=0){
    html+=states[st][1].map(([key,area])=>{const [city,email,phone]=ombudsmen[key];return `<div class="notice contactCard"><p class="fine">${L('Insurance Ombudsman|बीमा लोकपाल|বিমা লোকপাল')} · ${L(city)}${area?' · '+esc(L(area)):''}</p><p><b>${esc(email)}</b>${phone?'<br>'+esc(phone):''}</p></div>`}).join('')
    html+=`<p class="fine">${L('File online at|ऑनलाइन शिकायत|অনলাইনে অভিযোগ')}: <a href="https://cioins.co.in/Complaint/Online" target="_blank" rel="noopener">cioins.co.in</a></p>`
  }
  html+=`<details><summary>${L('Other help|और मदद|আরও সাহায্য')}</summary><p>${L('IRDAI Bima Bharosa takes complaints online, or call toll-free 155255 or 1800 4254 732.|IRDAI के बीमा भरोसा पोर्टल पर ऑनलाइन शिकायत करें, या टोल-फ़्री 155255 या 1800 4254 732 पर कॉल करें।|IRDAI-এর বিমা ভরসা পোর্টালে অনলাইনে অভিযোগ করুন, অথবা টোল-ফ্রি 155255 বা 1800 4254 732 নম্বরে ফোন করুন।')} <a href="https://bimabharosa.irdai.gov.in/" target="_blank" rel="noopener">bimabharosa.irdai.gov.in</a></p></details>
  <p class="fine">${L('From the Council for Insurance Ombudsmen and IRDAI websites, checked|बीमा लोकपाल परिषद और IRDAI की वेबसाइट से, जाँचा गया|বিমা লোকপাল পরিষদ ও IRDAI-এর ওয়েবসাইট থেকে, যাচাই করা হয়েছে')} ${contactsChecked}. ${L('Contacts can change, so check your insurer’s website before sending.|संपर्क बदल सकते हैं, भेजने से पहले कंपनी की वेबसाइट देखें।|যোগাযোগ বদলাতে পারে, পাঠানোর আগে সংস্থার ওয়েবসাইট দেখুন।')}</p>`
  return html
}
let contactsText=''
function openContacts(text=''){
  contactsText=text
  const saved=myCase()
  if(contactPick.insurer<0)contactPick.insurer=saved?.pick?.insurer??guessInsurer(details.insurer)
  if(contactPick.state<0)contactPick.state=saved?.pick?.state??guessState(details.address)
  modal(L('Where and how to send it|कहाँ और कैसे भेजें|কোথায় ও কীভাবে পাঠাবেন'),`<div id="contactsBody">${contactsBody(text)}</div>`)
}
function pickContact(kind,value){
  contactPick[kind]=value
  if(myCase())storeCase({pick:{...contactPick}})
  $('#contactsBody').innerHTML=contactsBody(contactsText)
  $('#dd-'+kind).focus()
}

// Listbox behaviour for the glass dropdowns.
function ddOpen(box,open){
  const btn=box.querySelector('button'),list=box.querySelector('ul')
  btn.setAttribute('aria-expanded',open);list.hidden=!open
  if(!open)return
  const cur=list.querySelector('[aria-selected=true]')||list.firstElementChild
  ddActive(list,cur);list.focus()
}
function ddActive(list,li){
  if(!li)return
  list.querySelectorAll('.active').forEach(x=>x.classList.remove('active'))
  li.classList.add('active');list.setAttribute('aria-activedescendant',li.id);li.scrollIntoView({block:'nearest'})
}
function ddChoose(box,li){if(li)(box.dataset.dd==='office'?pickOffice(+li.dataset.value):pickContact(box.dataset.dd,+li.dataset.value))}
for(const area of [dlg,root])area.addEventListener('click',e=>{
  const box=e.target.closest('.dropdown')
  for(const other of area.querySelectorAll('.dropdown'))if(other!==box&&!other.querySelector('ul').hidden)ddOpen(other,false)
  if(!box)return
  const li=e.target.closest('li[role=option]')
  if(li)return ddChoose(box,li)
  if(e.target.closest('button'))ddOpen(box,box.querySelector('ul').hidden)
})
for(const area of [dlg,root])area.addEventListener('keydown',e=>{
  const box=e.target.closest?.('.dropdown');if(!box)return
  const list=box.querySelector('ul'),items=[...list.children],cur=list.querySelector('.active')
  if(e.target.tagName==='BUTTON'){
    if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();ddOpen(box,true)}
    return
  }
  const at=items.indexOf(cur)
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ddActive(list,items[Math.max(0,Math.min(items.length-1,at+(e.key==='ArrowDown'?1:-1)))])}
  else if(e.key==='Home'||e.key==='End'){e.preventDefault();ddActive(list,items[e.key==='Home'?0:items.length-1])}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();ddChoose(box,cur)}
  else if(e.key==='Escape'||e.key==='Tab'){if(e.key==='Escape')e.preventDefault();ddOpen(box,false);box.querySelector('button').focus()}
  else if(e.key.length===1){
    const k=e.key.toLowerCase(),start=at+1
    const hit=[...items.slice(start),...items.slice(0,start)].find(x=>x.textContent.trim().toLowerCase().startsWith(k))
    if(hit)ddActive(list,hit)
  }
})
// Keep Escape inside an open list from closing the whole popup.
dlg.addEventListener('cancel',e=>{if(dlg.querySelector('.dropdown ul:not([hidden])'))e.preventDefault()})

// How to send it: three ways, each with a picture and short steps, then a reminder to keep proof.
const sendArt={
 email:'<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="4" y="8" width="56" height="34" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="m6 11 26 19 26-19" fill="none" stroke="currentColor" stroke-width="3"/><rect x="40" y="26" width="16" height="20" rx="2" fill="var(--amber,#ffcf43)"/><path d="M44 33h8M44 38h8" stroke="#131b15" stroke-width="2"/></svg>',
 post:'<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="6" y="10" width="52" height="32" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><rect x="42" y="15" width="11" height="13" rx="1.5" fill="var(--amber,#ffcf43)"/><path d="M13 30h22M13 36h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 branch:'<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M8 18 32 6l24 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M12 20v18m10-18v18m20-18v18m10-18v18M6 42h52" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="27" r="7" fill="var(--amber,#ffcf43)"/><path d="m28.5 27 2.5 2.5 4.5-5" stroke="#131b15" stroke-width="2" fill="none"/></svg>'
}
function sendGuide(){
  const way=(key,title,steps)=>`<details class="sendWay"><summary><i class="sendArt">${sendArt[key]}</i><span>${title}</span>${icon('add',20)}</summary><ol>${steps.map(x=>'<li>'+x+'</li>').join('')}</ol></details>`
  const help=helpButton()
  return `<h3 class="sendHead">${L('How to send it|कैसे भेजें|কীভাবে পাঠাবেন')}</h3>
  ${way('email',L('By email|ईमेल से|ইমেলে'),[
   L('Download your letter as a PDF on this page.|इसी पेज से अपना पत्र PDF में डाउनलोड करें।|এই পেজ থেকে চিঠিটি PDF হিসেবে ডাউনলোড করুন।'),
   L('Write a new email to the grievance address above. In the subject, put “Appeal” and your claim number.|ऊपर दिए शिकायत पते पर नया ईमेल लिखें। विषय में “Appeal” और दावा संख्या लिखें।|ওপরের অভিযোগের ঠিকানায় নতুন ইমেল লিখুন। বিষয়ে “Appeal” ও দাবি নম্বর লিখুন।'),
   L('Attach the PDF, the insurer’s decision letter and the other documents in your list of enclosures.|PDF, कंपनी का निर्णय पत्र और संलग्नक सूची के बाकी दस्तावेज़ जोड़ें।|PDF, সংস্থার সিদ্ধান্তের চিঠি ও সংযুক্তির তালিকার বাকি নথি যোগ করুন।'),
   L('Send it. Keep the sent email, and the reply with your complaint number.|भेजें। भेजा गया ईमेल और शिकायत संख्या वाला जवाब संभालकर रखें।|পাঠান। পাঠানো ইমেল ও অভিযোগ নম্বরসহ উত্তরটি রেখে দিন।')])}
  ${way('post',L('By Speed Post or Registered Post|स्पीड पोस्ट या रजिस्टर्ड पोस्ट से|স্পিড পোস্ট বা রেজিস্টার্ড পোস্টে'),[
   L('Print the letter and sign it.|पत्र प्रिंट करके हस्ताक्षर करें।|চিঠি প্রিন্ট করে সই করুন।'),
   L('Add photocopies of your documents. Keep the originals.|दस्तावेज़ों की फ़ोटोकॉपी लगाएँ। मूल अपने पास रखें।|নথির ফটোকপি দিন। আসলগুলি নিজের কাছে রাখুন।'),
   L('Send it to the grievance address printed on the insurer’s letter or website.|कंपनी के पत्र या वेबसाइट पर छपे शिकायत पते पर भेजें।|সংস্থার চিঠি বা ওয়েবসাইটে ছাপা অভিযোগের ঠিকানায় পাঠান।'),
   L('Keep the postal receipt. You can track it with its number on the India Post website.|डाक की रसीद रखें। उसके नंबर से इंडिया पोस्ट की वेबसाइट पर ट्रैक कर सकते हैं।|ডাকের রসিদ রাখুন। নম্বর দিয়ে ইন্ডিয়া পোস্টের ওয়েবসাইটে ট্র্যাক করতে পারবেন।')])}
  ${way('branch',L('By hand at a branch|शाखा में खुद जाकर|শাখায় নিজে গিয়ে'),[
   L('Print two copies of the letter and sign both.|पत्र की दो कॉपी प्रिंट करके दोनों पर हस्ताक्षर करें।|চিঠির দুটি কপি প্রিন্ট করে দুটিতেই সই করুন।'),
   L('Hand one copy, with photocopies of your documents, to the insurer’s branch office.|एक कॉपी दस्तावेज़ों की फ़ोटोकॉपी के साथ कंपनी की शाखा में दें।|একটি কপি নথির ফটোকপিসহ সংস্থার শাখা অফিসে দিন।'),
   L('Ask them to stamp, date and sign your second copy as received. Keep it safely.|दूसरी कॉपी पर “प्राप्त” की मुहर, तारीख़ और हस्ताक्षर करवाएँ और संभालकर रखें।|দ্বিতীয় কপিতে “প্রাপ্ত” সিল, তারিখ ও সই করিয়ে নিন এবং যত্ন করে রাখুন।')])}
  <div class="notice proofNote"><p><b>${L('Keep proof that you sent it|भेजने का प्रमाण रखें|পাঠানোর প্রমাণ রাখুন')}</b></p><p>${L('The sent email, the postal receipt or the stamped copy shows when the insurer got your letter. Then mark it as sent, so ClaimBack can count the 14 days for their reply.|भेजा गया ईमेल, डाक रसीद या मुहर लगी कॉपी से पता चलता है कि कंपनी को पत्र कब मिला। फिर इसे भेजा हुआ चिह्नित करें, ताकि ClaimBack जवाब के 14 दिन गिन सके।|পাঠানো ইমেল, ডাকের রসিদ বা সিল দেওয়া কপি দেখায় সংস্থা কবে চিঠি পেয়েছে। তারপর পাঠানো হিসেবে চিহ্নিত করুন, যাতে ClaimBack উত্তরের 14 দিন গুনতে পারে।')}</p>${myCase()?a('sent',icon('ok',18)+L('I’ve sent it: start the 14-day count|मैंने भेज दिया: 14 दिन की गिनती शुरू करें|পাঠিয়েছি: 14 দিনের গণনা শুরু করুন'),'outline'):''}</div>${help}`
}
function helpButton(){
  if(!HELP.whatsapp&&!HELP.email)return ''
  const msg=encodeURIComponent(L('Hello, I need help with my health insurance appeal on ClaimBack.|नमस्ते, मुझे ClaimBack पर अपनी स्वास्थ्य बीमा अपील में मदद चाहिए।|নমস্কার, ClaimBack-এ আমার স্বাস্থ্যবিমার আবেদনে সাহায্য দরকার।'))
  const href=HELP.whatsapp?`https://wa.me/${HELP.whatsapp.replace(/\D/g,'')}?text=${msg}`:`mailto:${HELP.email}?subject=${msg}`
  return `<div class="notice helpCard"><p><b>${L('Still stuck?|फिर भी उलझन है?|এখনও অসুবিধা?')}</b> ${L('Ask a person for help. Don’t send photos of your documents until you’re asked.|किसी व्यक्ति से मदद लें। कहे जाने तक अपने दस्तावेज़ों की फ़ोटो न भेजें।|একজন মানুষের সাহায্য নিন। চাওয়া না হলে নথির ছবি পাঠাবেন না।')}</p><a class="outline" href="${esc(href)}" target="_blank" rel="noopener">${icon('chat',18)} ${L('Get help|मदद लें|সাহায্য নিন')}</a></div>`
}
