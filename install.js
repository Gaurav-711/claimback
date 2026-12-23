// "Install ClaimBack": Android and desktop Chrome get the browser's own prompt, iPhones get the steps.
// Nothing is sent anywhere. Pressing "Not now" hides the bar for 30 days; the menu keeps the option.
const installKey='claimback.install'
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
const isIphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)
// Browsers inside apps such as Instagram have no "Add to Home Screen".
const inAppBrowser=isIphone&&(!/Safari\//.test(navigator.userAgent)||/FBAN|FBAV|Instagram|GSA\//.test(navigator.userAgent))
let installEvent=null,barShown=false
const canInstall=()=>!installed()&&(!!installEvent||isIphone)
const installLabel=()=>L('Install ClaimBack|ClaimBack इंस्टॉल करें|ClaimBack ইনস্টল করুন')
const installNote=()=>L('Opens like an app, even without internet. No login.|ऐप की तरह खुलता है, बिना इंटरनेट भी। लॉगिन नहीं चाहिए।|অ্যাপের মতো খোলে, ইন্টারনেট ছাড়াও। লগইন লাগে না।')
function laterPressed(){try{return Date.now()-Number(localStorage.getItem(installKey)||0)<30*864e5}catch{return false}}
function installLater(){try{localStorage.setItem(installKey,Date.now())}catch{}syncInstall()}
// Runs after every page change (main.js) and while scrolling. The bar waits until the first screen is read.
function syncInstall(){
  const file='/manifest'+['','-hi','-bn'][lang]+'.webmanifest',link=$('#manifest')
  if(link.getAttribute('href')!==file)link.setAttribute('href',file)
  const allowed=s===0&&canInstall()&&!laterPressed()
  barShown=allowed&&(barShown||scrollY>innerHeight*.6)
  let bar=$('#installBar')
  if(!barShown){bar?.remove();return}
  if(bar?.lang===root.lang)return
  if(!bar){bar=document.createElement('aside');bar.id='installBar';document.body.append(bar)}
  bar.lang=root.lang;bar.setAttribute('aria-label',installLabel())
  bar.innerHTML=`<img src="/img/logo-192.png" alt="" width="52" height="52"><p><b>${installLabel()}</b><span>${installNote()}</span></p><div>${a('install',isIphone?L('Show me how|तरीका देखें|কীভাবে দেখুন'):L('Install|इंस्टॉल करें|ইনস্টল করুন'),'barYes')}${a('installLater',L('Not now|अभी नहीं|এখন নয়'),'barNo')}</div>`
}
async function installApp(){
  if(!installEvent){if(isIphone)iphoneSteps();return}
  const event=installEvent;installEvent=null
  event.prompt()
  if((await event.userChoice).outcome==='dismissed')installLater();else syncInstall()
}
function iphoneSteps(){
  const share='<svg class="shareGlyph" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m-4 4 4-4 4 4M8 10H6v11h12V10h-2"/></svg>'
  const steps=[
    inAppBrowser&&L('Open this page in Safari first. This app’s own browser cannot add it.|पहले यह पेज Safari में खोलें। इस ऐप के ब्राउज़र से यह नहीं जुड़ेगा।|আগে এই পেজটি Safari-তে খুলুন। এই অ্যাপের ব্রাউজার থেকে যোগ করা যায় না।'),
    L(`Tap Share ${share}. If you cannot see it, tap ••• first.|Share ${share} दबाएँ। न दिखे तो पहले ••• दबाएँ।|Share ${share} চাপুন। দেখা না গেলে আগে ••• চাপুন।`),
    L('Choose “Add to Home Screen”. You may need to scroll down.|“Add to Home Screen” (होम स्क्रीन में जोड़ें) चुनें। नीचे स्क्रॉल करना पड़ सकता है।|“Add to Home Screen” (হোম স্ক্রিনে যোগ করুন) বেছে নিন। নিচে স্ক্রোল করতে হতে পারে।'),
    L('Tap “Add”. The ClaimBack icon appears with your other apps.|“Add” (जोड़ें) दबाएँ। ClaimBack का आइकन आपके बाकी ऐप के साथ दिखेगा।|“Add” (যোগ করুন) চাপুন। অন্য অ্যাপের সঙ্গে ClaimBack-এর আইকন দেখা যাবে।')].filter(Boolean)
  modal(installLabel(),`<ol class="installSteps">${steps.map(x=>`<li><span>${x}</span></li>`).join('')}</ol><div class="notice"><p>${L('On iPhone the app keeps its own saved cases. A case you saved in the browser stays in the browser, so open it there.|iPhone पर ऐप अपने मामले अलग रखता है। ब्राउज़र में सहेजा मामला ब्राउज़र में ही रहता है, उसे वहीं खोलें।|iPhone-এ অ্যাপ নিজের দাবি আলাদা রাখে। ব্রাউজারে সেভ করা দাবি ব্রাউজারেই থাকে, সেখানেই খুলুন।')}</p></div>`)
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;syncInstall()})
addEventListener('appinstalled',()=>{installEvent=null;syncInstall()})
document.addEventListener('scroll',()=>{if(!barShown&&s===0)syncInstall()},{passive:true})
// In the installed app, ask the browser not to clear saved cases when the phone runs low on space.
if(installed())navigator.storage?.persist?.().catch(()=>{})
// An installed app can stay open for days. Coming back to it loads the newest version, but only on
// the home page or the case tracker, where nothing half-written can be lost.
const openedAt=Date.now()
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&navigator.onLine&&Date.now()-openedAt>6*36e5&&!dlg.open&&(s===0||(s===5&&location.hash==='#track')))location.reload()
})
// The icon's "Start my appeal" shortcut, pressed while the app is already open on the home page or tracker.
addEventListener('hashchange',()=>{
  if(location.hash!=='#start')return
  history.replaceState(null,'',location.pathname+location.search)
  if(s===0||s===5){if(dlg.open)dlg.close();newDraft();go(7)}
})
