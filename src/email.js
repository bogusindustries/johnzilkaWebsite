const ADDRESS = 'johnzilka@gmail.com'
const MAILTO = `mailto:${ADDRESS}?subject=Nice%20Website&body=Hey!%20I'd%20like%20to%20know%20more%20about...`

let notice
let timer

// Shows `text` centred above the button, kept inside the screen edges.
function show(document, button, text, milliseconds) {
    clearTimeout(timer)
    notice?.remove()
    notice = document.createElement('div')
    notice.className = 'emailNotice'
    notice.setAttribute('role', 'status')
    notice.textContent = text
    document.body.appendChild(notice)

    const { left, top, width } = button.getBoundingClientRect()
    const space = document.documentElement.clientWidth - notice.offsetWidth - 8
    notice.style.left = `${Math.max(8, Math.min(left + (width - notice.offsetWidth) / 2, space))}px`
    notice.style.top = `${Math.max(8, top - notice.offsetHeight - 8)}px`

    const current = notice
    timer = setTimeout(() => current.remove(), milliseconds)
}

// Copies the address as well as opening the mail app, which may not be set up.
export async function emailMe(button, {
    document = globalThis.document,
    location = globalThis.location,
    clipboard = globalThis.navigator?.clipboard,
} = {}) {
    // Start the copy first: browsers only allow it as a direct result of the click.
    const copy = clipboard ? clipboard.writeText(ADDRESS) : Promise.reject(new Error('no clipboard'))
    location.href = MAILTO
    try {
        await copy
        show(document, button, 'Email address copied', 2500)
    } catch {
        show(document, button, ADDRESS, 8000)
    }
}
