const docRoot = document.documentElement
const isNight = () => docRoot.dataset.theme === 'night'
function paintTheme(night) {
  docRoot.dataset.theme = night ? 'night' : 'day'
  document.querySelector('meta[name="theme-color"]').content = night ? '#081723' : '#131811'
}
try { paintTheme(localStorage.getItem('claimback.theme') === 'night') }
catch { paintTheme(false) }

function themeLabel() {
  return isNight()
    ? L('Switch to light mode|लाइट मोड चालू करें|লাইট মোড চালু করুন')
    : L('Switch to dark mode|डार्क मोड चालू करें|ডার্ক মোড চালু করুন')
}
function themeControl(){
  const moon='<path d="M20.9 13.5A9 9 0 1 1 10.5 3.1a7.35 7.35 0 0 0 10.4 10.4Z"/><path d="M17 3v4m-2-2h4m1.4 3.8v1.8m-.9-.9h1.8"/>'
  const sun='<circle cx="12" cy="12" r="4.3"/><path d="M12 1.5v3m0 15v3M1.5 12h3m15 0h3M4.6 4.6l2.1 2.1m10.6 10.6 2.1 2.1m0-14.8-2.1 2.1M6.7 17.3l-2.1 2.1"/>'
  const icons=[moon,sun].map(icon=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`).join('')
  return a('theme',icons,'round themeToggle',`aria-label="${themeLabel()}" title="${themeLabel()}"`)
}
let themeTimer
function toggleTheme() {
  const night = !isNight()
  clearTimeout(themeTimer)
  if(!reduce){
    docRoot.classList.add('switching')
    themeTimer=setTimeout(()=>docRoot.classList.remove('switching'),1100)
  }
  paintTheme(night)
  try { localStorage.setItem('claimback.theme',docRoot.dataset.theme) } catch {}
  for(const button of $$('.themeToggle')){
    button.setAttribute('aria-label',themeLabel())
    button.title=themeLabel()
  }
}
const nightScenes=new Set(['umbrella','family','walk','father','guide0','guide1','guide2','guide3'])
function sceneImages(scene,priority=false){
  const hasNight=nightScenes.has(scene)
  const imageFor=(night)=>`<img class="${night?'evening':'daylight'}" alt="" src="img/${scene}${night?'-night':''}.webp" fetchpriority="${priority && (night===isNight()||!hasNight)?'high':'low'}">`
  return imageFor(false)+(hasNight?imageFor(true):'')
}
