// Plays Snowgoose's turns off the main thread for src/ai/snowgoose/SnowgooseWorker.ts. The rest of this folder is
// Snowgoose's browser bundle (its docs/konkr-api.md)
const port = new URLSearchParams(self.location.search).get('port')
let snowgoose

load().then(() => self.postMessage({ ready: true }), error => self.postMessage({ error: messageOf(error) }))

async function load() {
    snowgoose = await import(port ? `http://localhost:${port}/snowgoose.js` : './snowgoose.js')
    await snowgoose.init()
}

// comes only once it's ready
self.onmessage = ({ data: { konkrmap, effort } }) => {
    try {
        self.postMessage({ turn: snowgoose.play(konkrmap, effort) })
    } catch (error) {
        self.postMessage({ refused: messageOf(error) })
    }
}

function messageOf(error) {
    return error instanceof Error ? error.message : String(error)
}
