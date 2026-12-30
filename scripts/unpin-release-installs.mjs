// Moves installed apps pinned to an old release folder to the home page, which loads the current release.
// Releases before konkr2 PR #581 had a manifest with relative start_url and scope and no id, so an app installed
// from the home page took /releases/<version>/ as its id, start URL and scope, and stayed on that release.
// - Android and desktop Chrome: the manifest keeps the folder as its id, so Chrome sees the same app and updates its
//   start URL and scope to /
// - iOS home-screen apps never re-read the manifest: the page moves them to the home page itself
// Safe to run again: it skips folders it already changed and releases that ship an id of their own.
// Run from the repo root: bun scripts/unpin-release-installs.mjs (or node)
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const releasesDir = '_site/releases'
const marker = 'konkrMovingToCurrentRelease'
// the same lines as konkr2's index.html, in ES5 like the rest of the old pages' early scripts
const redirect = `<script>
        window.${marker} = window.navigator.standalone === true
            && /^\\/releases\\/\\d+\\.\\d+\\.\\d+\\//.test(window.location.pathname)
        if (window.${marker}) {
            window.location.replace(window.location.pathname.replace(/^\\/releases\\/[^/]+\\//, '/')
                + window.location.search + window.location.hash)
        }
    </script>`

const versions = readdirSync(releasesDir).filter(name => /^\d+\.\d+\.\d+$/.test(name))
let manifests = 0
let pages = 0
for (const version of versions) {
    const manifestPath = join(releasesDir, version, 'manifest.json')
    if (existsSync(manifestPath)) {
        const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
        if (manifest.id === undefined) {
            // the id Chrome generated from the old start_url, so the update matches the installed app
            const updated = { id: `/releases/${version}/`, ...manifest, start_url: '/', scope: '/' }
            writeFileSync(manifestPath, JSON.stringify(updated, null, 2) + '\n')
            manifests++
        }
    }

    const pagePath = join(releasesDir, version, 'index.html')
    if (existsSync(pagePath)) {
        const page = readFileSync(pagePath, 'utf8')
        if (!page.includes(marker)) {
            if (!page.includes('<head>')) throw new Error(`no <head> in ${pagePath}`)
            writeFileSync(pagePath, page.replace('<head>', `<head>\n    ${redirect}`))
            pages++
        }
    }
}
console.log(`${versions.length} releases: rewrote ${manifests} manifests, added the iOS redirect to ${pages} pages`)
