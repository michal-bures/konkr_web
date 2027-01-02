// The browser bundle's entry point. docs/konkr-api.md says how to use it.
import { load } from './snowgoose.wasm-runtime.js'

export const apiVersion = 1

let engine

export async function init() {
    const [{ exports }, network] = await Promise.all([
        load(new URL('snowgoose.wasm', import.meta.url).href),
        readText(new URL('damsel.json', import.meta.url))
    ])
    exports.load(network)
    engine = exports
}

export function play(konkrmap, effort) {
    if (!engine) throw new Error('Expected init to finish before play')
    if (!Number.isInteger(effort)) throw new Error(`Expected an integer effort got ${effort}`)
    return JSON.parse(engine.play(konkrmap, effort))
}

async function readText(url) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Can't load ${url}: ${response.status}`)
    return response.text()
}
