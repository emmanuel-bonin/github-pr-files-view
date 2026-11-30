async function setViewedState(action) {
  const selector = 'button[data-telemetry-action="pull_requests.diff.toggle_viewed"]'
  const scrollY = window.scrollY
  let count = -1

  // GitHub mounts the diffs only when they get close to the viewport
  while (count !== document.querySelectorAll(selector).length) {
    count = document.querySelectorAll(selector).length
    window.scrollTo(0, document.body.scrollHeight)
    await new Promise((resolve) => setTimeout(resolve, 800))
  }
  window.scrollTo(0, scrollY)

  const buttons = [...document.querySelectorAll(selector)]
  const toClick = buttons.filter(
    (button) => action === 'toggle' || button.getAttribute('aria-pressed') === String(action === 'unview')
  )
  toClick.forEach((button) => button.click())
  return { total: buttons.length, changed: toClick.length }
}

const status = document.getElementById('status')
const buttons = document.querySelectorAll('[data-action]')
const doneLabels = { view: 'marked as viewed', unview: 'marked as not viewed', toggle: 'toggled' }

chrome.tabs.query({ active: true, currentWindow: true, url: 'https://github.com/*/pull/*/changes*' }, ([tab]) => {
  if (!tab) {
    return
  }
  document.getElementById('hint').hidden = true
  document.getElementById('actions').hidden = false

  buttons.forEach((button) =>
    button.addEventListener('click', async () => {
      const action = button.dataset.action
      buttons.forEach((b) => (b.disabled = true))
      status.textContent = 'Loading all files…'
      try {
        const [{ result }] = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          args: [action],
          func: setViewedState,
        })
        status.textContent = result.total
          ? `${result.changed} ${result.changed === 1 ? 'file' : 'files'} ${doneLabels[action]} (${result.total} total)`
          : 'No file found. Are you signed in to GitHub?'
      } catch (err) {
        status.textContent = err.message
      }
      buttons.forEach((b) => (b.disabled = false))
    })
  )
})
