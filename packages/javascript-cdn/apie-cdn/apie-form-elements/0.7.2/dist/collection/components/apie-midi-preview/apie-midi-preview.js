import { Host, h } from "@stencil/core";
const LOOKAHEAD_SECONDS = 0.6;
export class ApieMidiPreview {
    constructor() {
        this.notes = [];
        this.context = null;
        this.output = null;
        // song position in seconds that corresponds to audio context time startedAt
        this.startedAt = 0;
        this.offset = 0;
        this.nextNote = 0;
        this.file = null;
        this.playText = 'Play';
        this.pauseText = 'Pause';
        this.errorText = 'Could not read this MIDI file';
        this.duration = 0;
        this.position = 0;
        this.playing = false;
        this.failed = false;
    }
    async onFileChange(newFile) {
        this.stop();
        this.notes = [];
        this.duration = 0;
        this.position = 0;
        this.failed = false;
        if (newFile === null) {
            return;
        }
        try {
            // loaded lazily so the parser is only downloaded when a midi file is previewed
            const { Midi } = await import('@tonejs/midi');
            const buffer = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);
                reader.readAsArrayBuffer(newFile);
            });
            const midi = new Midi(buffer);
            if (this.file !== newFile) {
                return;
            }
            this.notes = midi.tracks
                // channel 10 is percussion, which a plain oscillator can't imitate
                .filter((track) => !track.instrument.percussion)
                .flatMap((track) => track.notes.map((n) => ({ time: n.time, duration: n.duration, midi: n.midi, velocity: n.velocity })))
                .sort((a, b) => a.time - b.time);
            this.duration = midi.duration;
        }
        catch (e) {
            this.failed = true;
        }
    }
    componentWillLoad() {
        return this.onFileChange(this.file);
    }
    disconnectedCallback() {
        var _a;
        this.stop();
        (_a = this.context) === null || _a === void 0 ? void 0 : _a.close();
        this.context = null;
    }
    currentPosition() {
        return this.context && this.playing ? this.context.currentTime - this.startedAt : this.offset;
    }
    play() {
        if (!this.notes.length) {
            return;
        }
        if (!this.context) {
            this.context = new AudioContext();
        }
        this.context.resume();
        if (this.offset >= this.duration) {
            this.offset = 0;
        }
        this.startAt(this.offset);
    }
    startAt(position) {
        this.silence();
        this.offset = position;
        this.startedAt = this.context.currentTime - position;
        this.nextNote = this.notes.findIndex((n) => n.time + n.duration > position);
        if (this.nextNote < 0) {
            this.nextNote = this.notes.length;
        }
        this.output = this.context.createGain();
        this.output.gain.value = 0.25;
        this.output.connect(this.context.destination);
        this.playing = true;
        this.tick();
        this.timer = window.setInterval(() => this.tick(), 100);
    }
    tick() {
        const position = this.currentPosition();
        this.position = Math.min(position, this.duration);
        if (position >= this.duration) {
            this.stop();
            this.offset = 0;
            this.position = this.duration;
            return;
        }
        const horizon = position + LOOKAHEAD_SECONDS;
        while (this.nextNote < this.notes.length && this.notes[this.nextNote].time < horizon) {
            this.schedule(this.notes[this.nextNote++]);
        }
    }
    schedule(note) {
        const ctx = this.context;
        const start = Math.max(this.startedAt + note.time, ctx.currentTime);
        const end = this.startedAt + note.time + note.duration;
        if (end <= start) {
            return;
        }
        const oscillator = ctx.createOscillator();
        const envelope = ctx.createGain();
        oscillator.type = 'triangle';
        oscillator.frequency.value = 440 * Math.pow(2, (note.midi - 69) / 12);
        const peak = Math.max(note.velocity, 0.05);
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(peak, start + 0.01);
        envelope.gain.setValueAtTime(peak, Math.max(start + 0.01, end - 0.05));
        envelope.gain.linearRampToValueAtTime(0, end + 0.05);
        oscillator.connect(envelope).connect(this.output);
        oscillator.start(start);
        oscillator.stop(end + 0.06);
    }
    // stops the scheduler and every note that was already scheduled
    silence() {
        var _a;
        window.clearInterval(this.timer);
        (_a = this.output) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.output = null;
    }
    pause() {
        this.offset = this.currentPosition();
        this.stop();
    }
    stop() {
        if (this.playing) {
            this.offset = this.currentPosition();
        }
        this.silence();
        this.playing = false;
    }
    seek(position) {
        this.position = position;
        if (this.playing) {
            this.startAt(position);
        }
        else {
            this.offset = position;
        }
    }
    format(seconds) {
        const total = Math.floor(seconds);
        return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
    }
    render() {
        if (this.failed) {
            return (h(Host, null, h("p", { class: "error" }, this.errorText)));
        }
        const label = this.playing ? this.pauseText : this.playText;
        return (h(Host, null, h("div", { class: "player" }, h("button", { type: "button", "aria-label": label, title: label, disabled: !this.notes.length, onClick: () => (this.playing ? this.pause() : this.play()) }, h("ion-icon", { name: this.playing ? 'pause' : 'play' })), h("input", { type: "range", min: "0", max: this.duration, step: "0.1", value: this.position, disabled: !this.notes.length, onInput: (e) => this.seek(parseFloat(e.target.value)) }), h("span", { class: "time" }, this.format(this.position), " / ", this.format(this.duration)))));
    }
    static get is() { return "apie-midi-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-midi-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-midi-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "File | null",
                    "resolved": "File",
                    "references": {
                        "File": {
                            "location": "global",
                            "id": "global::File"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            },
            "playText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "play-text",
                "defaultValue": "'Play'"
            },
            "pauseText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "pause-text",
                "defaultValue": "'Pause'"
            },
            "errorText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error-text",
                "defaultValue": "'Could not read this MIDI file'"
            }
        };
    }
    static get states() {
        return {
            "duration": {},
            "position": {},
            "playing": {},
            "failed": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
