import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])

// `npm test` builds first. Paths are compared as strings, so letter case must match.
const dist = walk(join(root, 'dist')).map((f) => relative(join(root, 'dist'), f))
const files = new Set(dist)
const read = (f) => readFileSync(join(root, 'dist', f), 'utf8')
const pages = dist.filter((f) => f.endsWith('.html'))
const sources = walk(join(root, 'src')).filter((f) => f.endsWith('.js'))
const code = (f) => readFileSync(f, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')

const addresses = ['https://bogusindustries.github.io/johnzilkaWebsite/', 'https://johnzilka.com/']

function refsIn(html) {
    const body = html.replace(/<!--[\s\S]*?-->/g, '')
    const single = [...body.matchAll(/\s(?:href|src|poster)\s*=\s*["']([^"']*)["']/g)].map((m) => m[1])
    const sets = [...body.matchAll(/\ssrcset\s*=\s*["']([^"']*)["']/g)]
        .flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0]))
    return [...single, ...sets].filter(Boolean)
}

// Refs in `list` (as written on `from`) that leave the site or name a missing file.
function broken(list, from) {
    const bad = []
    for (const ref of list) {
        if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) continue
        for (const site of addresses) {
            const url = new URL(ref, site + from)
            const path = decodeURIComponent(url.href.slice(site.length).split(/[?#]/)[0]) || 'index.html'
            if (!url.href.startsWith(site) || !files.has(path)) bad.push(`${from}: ${ref} at ${site}`)
        }
    }
    return bad
}

test('the build inputs are not ignored by git', () => {
    for (const f of ['package.json', 'package-lock.json', 'vite.config.js']) {
        assert.throws(() => execFileSync('git', ['check-ignore', '--no-index', '-q', f], { cwd: root }), `${f} is ignored`)
    }
})

// Drafts that nothing links to and the build has never included.
const drafts = ['pet-photography.html', 'portrait-photography.html']

test('every source page except the drafts is built', () => {
    const src = readdirSync(join(root, 'src')).filter((f) => f.endsWith('.html') && !drafts.includes(f)).sort()
    assert.deepEqual([...pages].sort(), src)
})

test('no source maps are published', () => {
    assert.deepEqual(dist.filter((f) => f.endsWith('.map')), [])
    assert.deepEqual(dist.filter((f) => /\.(js|css)$/.test(f) && read(f).includes('sourceMappingURL=')), [])
})

test('every link and file in the built pages resolves at both addresses', () => {
    assert.deepEqual(pages.flatMap((p) => broken(refsIn(read(p)), p)), [])
})

test('every file in the built styles resolves at both addresses', () => {
    const bad = dist.filter((f) => f.endsWith('.css')).flatMap((f) =>
        broken([...read(f).matchAll(/url\(\s*["']?([^"')]+)/g)].map((m) => m[1]), f))
    assert.deepEqual(bad, [])
})

test('every page or file named in a script resolves at both addresses', () => {
    const bad = sources.flatMap((f) => {
        const text = code(f)
        const moves = [...text.matchAll(/location(?:\.href)?\s*=\s*["'`]([^"'`]*)["'`]/g)].map((m) => m[1])
        const assets = [...text.matchAll(/["'`]([^"'`\n:?]+\.(?:html|png|jpe?g|webp|gif|svg|fbx|glb|gltf|hdr|mp4|webm|mp3))(?:#[^"'`]*)?["'`]/g)].map((m) => m[1])
        // Scripts run on root-level pages, so their paths resolve from the root.
        return broken([...moves, ...assets], 'index.html').map((b) => `${relative(root, f)} -> ${b}`)
    })
    assert.deepEqual(bad, [])
})

test('the lockfile covers the Linux build machine', () => {
    const packages = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8')).packages
    for (const name of ['@rollup/rollup-linux-x64-gnu', '@esbuild/linux-x64']) {
        assert.ok(packages['node_modules/' + name], `${name} is missing from package-lock.json`)
    }
})
