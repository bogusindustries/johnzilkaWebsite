import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { emailMe } from '../src/email.js'

// Just enough of a browser to run the click handler.
function fakes(clipboard) {
    const shown = []
    const document = {
        documentElement: { clientWidth: 360 },
        body: { appendChild: (el) => shown.push(el) },
        createElement: () => ({
            style: {}, offsetWidth: 200, offsetHeight: 40,
            setAttribute() {},
            remove() { shown.splice(shown.indexOf(this), 1) },
        }),
    }
    const button = { getBoundingClientRect: () => ({ left: 300, top: 500, width: 60 }) }
    const location = { href: '' }
    return { shown, button, env: { document, location, clipboard } }
}
const working = () => {
    const copied = []
    return { copied, writeText: async (text) => { copied.push(text) } }
}

test('copies the address, opens the mail app and says so', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const clipboard = working()
    const { shown, button, env } = fakes(clipboard)
    await emailMe(button, env)
    assert.deepEqual(clipboard.copied, ['johnzilka@gmail.com'])
    assert.match(env.location.href, /^mailto:johnzilka@gmail\.com\?subject=/)
    assert.deepEqual(shown.map((el) => el.textContent), ['Email address copied'])
    assert.equal(shown[0].style.left, '152px', 'kept inside a 360px screen')
    t.mock.timers.tick(3000)
    assert.equal(shown.length, 0)
})

for (const [name, clipboard] of [
    ['refuses', { writeText: async () => { throw new Error('denied') } }],
    ['is unavailable', undefined],
]) {
    test(`shows the address when the clipboard ${name}`, async (t) => {
        t.mock.timers.enable({ apis: ['setTimeout'] })
        const { shown, button, env } = fakes(clipboard)
        await emailMe(button, env)
        assert.match(env.location.href, /^mailto:/)
        assert.deepEqual(shown.map((el) => el.textContent), ['johnzilka@gmail.com'])
    })
}

test('a second click replaces the notice', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const { shown, button, env } = fakes(working())
    await emailMe(button, env)
    await emailMe(button, env)
    assert.equal(shown.length, 1)
})

test('both email buttons use it', () => {
    for (const script of ['script-contact.js', 'script-home.js']) {
        const code = readFileSync(new URL(`../src/${script}`, import.meta.url), 'utf8')
        assert.match(code, /emailMe\(/, script)
    }
})
