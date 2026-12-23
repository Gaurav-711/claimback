// The user's own appeal, kept in this browser only (localStorage). Nothing is sent anywhere.
const caseKey='claimback.case'
const blankDetails=()=>({insurer:'',claim:'',policy:'',name:'',wording:'',patient:'',hospital:'',admitted:'',discharged:'',priorCover:'',groEmail:'',groAddress:'',address:'',phone:'',email:''})
const contactKeys=['name','address','phone','email']
let details=blankDetails()
// Filled by ai.js after a document reading: the plain explanation, and the policy clauses to cite.
let aiNote=null,cites=[]
let policyRun=null // a policy still being read, or whose reading failed. Never saved. See ai.js.
// [key, label, placeholder, autocomplete, group]. Group 0: the claim. Group 1: the sender's contact details.
const detailFields=()=>[
  ['insurer',L('Insurance company|बीमा कंपनी|বিমা সংস্থা'),L('e.g. Star Health|जैसे स्टार हेल्थ|যেমন স্টার হেলথ'),'organization',0],
  ['groEmail',L('Insurer’s grievance email, if printed|कंपनी का शिकायत ईमेल, अगर छपा हो|সংস্থার অভিযোগের ইমেল, ছাপা থাকলে'),L('Often on the letter, near “Grievance”|अक्सर पत्र में “Grievance” के पास|প্রায়ই চিঠিতে “Grievance”-এর কাছে'),'off',0],
  ['groAddress',L('Insurer’s grievance address, if printed|कंपनी का शिकायत पता, अगर छपा हो|সংস্থার অভিযোগের ঠিকানা, ছাপা থাকলে'),'','off',0],
  ['claim',L('Claim number|दावा संख्या|দাবি নম্বর'),'','off',0],
  ['policy',L('Policy number|पॉलिसी संख्या|পলিসি নম্বর'),'','off',0],
  ['patient',L('Patient, if not the policyholder|मरीज़ (अगर पॉलिसीधारक नहीं)|রোগী (পলিসিধারী না হলে)'),'','off',0],
  ['hospital',L('Hospital|अस्पताल|হাসপাতাল'),'','off',0],
  ['admitted',L('Date of admission|भर्ती की तारीख़|ভর্তির তারিখ'),L('e.g. 12 Nov 2026|जैसे 12 नवंबर 2026|যেমন 12 নভেম্বর 2026'),'off',0],
  ['discharged',L('Date of discharge|छुट्टी की तारीख़|ছুটির তারিখ'),'','off',0],
  ['wording',L('Reason as written in the letter|पत्र में लिखी वजह|চিঠিতে লেখা কারণ'),L('Copy the sentence from the decision|फ़ैसले वाला वाक्य लिखें|সিদ্ধান্তের বাক্যটি লিখুন'),'off',0],
  ['priorCover',L('Earlier cover or portability, if any|पहले का कवर या पोर्टेबिलिटी, अगर हो|আগের কভার বা পোর্টেবিলিটি, যদি থাকে'),L('e.g. Covered since April 2021, ported in March 2025|जैसे अप्रैल 2021 से कवर, मार्च 2025 में पोर्ट किया|যেমন এপ্রিল 2021 থেকে কভার, মার্চ 2025-এ পোর্ট করা'),'off',0],
  ['name',L('Name of the policyholder|पॉलिसीधारक का नाम|পলিসিধারীর নাম'),'','name',1],
  ['address',L('Postal address|डाक पता|ডাক ঠিকানা'),'','street-address',1],
  ['phone',L('Phone|फ़ोन|ফোন'),'','tel',1],
  ['email',L('Email|ईमेल|ইমেল'),'','email',1]
]
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
// Several cases can be saved. One of them is "active": it is the one the tracker shows.
const storeKey='claimback.cases'
function readStore(){
  try{
    const data=JSON.parse(localStorage.getItem(storeKey))
    if(data&&data.v===2&&data.cases)return data
    const old=JSON.parse(localStorage.getItem(caseKey)) // a single case saved by the earlier version
    if(old&&old.v===1){const id='c'+(old.created||Date.now());old.id=id;return {v:2,active:id,cases:{[id]:old}}}
  }catch{}
  return {v:2,active:null,cases:{}}
}
function writeStore(data){
  try{localStorage.setItem(storeKey,JSON.stringify(data));localStorage.removeItem(caseKey)}catch{}
}
const allCases=()=>Object.values(readStore().cases).sort((a,b)=>b.created-a.created)
function myCase(){const data=readStore();return data.cases[data.active]||null}
let editingId=null // set while the user edits a saved case; null while they draft a new one
function storeCase(changes,id){
  const data=readStore();id=id||data.active
  if(!id||!data.cases[id]){id='c'+Date.now();data.cases[id]={v:1,id,stage:0,outcome:-1,created:Date.now()}}
  Object.assign(data.cases[id],changes);data.active=id;writeStore(data)
  return data.cases[id]
}
function setActive(id){const data=readStore();if(data.cases[id]){data.active=id;writeStore(data)}}
function forgetCase(){
  const data=readStore();delete data.cases[data.active]
  data.active=Object.values(data.cases).sort((a,b)=>b.created-a.created)[0]?.id||null
  writeStore(data);editingId=null
}
// Start a blank draft (from "Start my appeal"). The saved cases stay as they are.
function newDraft(){editingId=null;draftReason=0;amounts=['',''];details=blankDetails();const last=allCases()[0];if(last)for(const k of contactKeys)details[k]=last.details?.[k]||'';contactPick={insurer:-1,state:-1};aiNote=null;cites=[];policyRun=null}
// Save the form when the user creates a draft: update the case being edited, or add a new one.
function saveDraftCase(){
  const fields={reason:draftReason,amounts:[...amounts],details:{...details},ai:aiNote?{...aiNote}:null,cites:cites.map(c=>({...c}))}
  if(editingId&&readStore().cases[editingId])storeCase(fields,editingId)
  else{const created=storeCase({...fields,stage:0,outcome:-1,created:Date.now(),letter:null,sentOn:null,repliedOn:null},'c'+Date.now());editingId=created.id}
}
function saveLetter(text){if(editingId)storeCase({letter:{key:draftKey(),text}},editingId)}
// Put a saved case back into the form state and make it the active one.
function loadCase(saved=myCase()){
  if(!saved)return false
  setActive(saved.id);editingId=saved.id
  draftReason=saved.reason;amounts=[...(saved.amounts||['',''])]
  details=Object.assign(blankDetails(),saved.details)
  aiNote=saved.ai||null;policyRun=null;cites=(saved.cites||[]).map(c=>({...c}))
  if(saved.letter)draftCache.set(saved.letter.key,saved.letter.text)
  return true
}
const caseTitle=c=>[c.details?.insurer,c.details?.claim].map(v=>(v||'').trim()).filter(Boolean).map(esc).join(' · ')||reasonName(c.reason)
const shortDate=ms=>new Date(ms).toLocaleDateString(numLang(),{day:'numeric',month:'short',year:'numeric'})
const reasonName=r=>r===4?L('Unclear reason|अस्पष्ट कारण|অস্পষ্ট কারণ'):L(cases[r][0])
loadCase()
