const form = document.querySelector('#contact'), note = document.querySelector('#contactNote'), button = form.querySelector('button')
const say = text => { note.textContent = text }
form.addEventListener('submit', async event => {
  event.preventDefault()
  const message = form.elements.message.value.trim()
  if (!message) { say(form.dataset.empty); form.elements.message.focus(); return }
  const label = button.textContent
  button.disabled = true; button.textContent = form.dataset.sending; say('')
  try {
    const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: form.elements.topic.value, message, website: form.elements.website.value, lang: document.documentElement.lang }) })
    if (!response.ok) throw new Error(response.status)
    const thanks = document.querySelector('#contactThanks')
    form.hidden = true; thanks.hidden = false; thanks.querySelector('h2').focus()
  } catch { say(form.dataset.failed) }
  button.disabled = false; button.textContent = label
})
