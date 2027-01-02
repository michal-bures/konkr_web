// Plays Snowgoose's turns off the main thread for src/ai/snowgoose/SnowgooseWorker.ts. The rest of this folder is
// Snowgoose's browser bundle (its docs/konkr-api.md)
import { init, play } from './snowgoose.js'

init().then(() => self.postMessage({ ready: true }), error => self.postMessage({ error: messageOf(error) }))

// comes only once it's ready
self.onmessage = ({ data: { konkrmap, effort } }) => {
    try {
        self.postMessage({ turn: play(konkrmap, effort) })
    } catch (error) {
        self.postMessage({ refused: messageOf(error) })
    }
}

function messageOf(error) {
    return error instanceof Error ? error.message : String(error)
}
