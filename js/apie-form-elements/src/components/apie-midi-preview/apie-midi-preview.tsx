import { Component, Host, h, Prop, Watch, State } from '@stencil/core';

interface MidiNote {
  time: number;
  duration: number;
  midi: number;
  velocity: number;
}

const LOOKAHEAD_SECONDS = 0.6;

@Component({
  tag: 'apie-midi-preview',
  styleUrl: 'apie-midi-preview.css',
  shadow: true,
})
export class ApieMidiPreview {
  private notes: MidiNote[] = [];

  private context: AudioContext | null = null;

  private output: GainNode | null = null;

  private timer: number | undefined;

  // song position in seconds that corresponds to audio context time startedAt
  private startedAt = 0;

  private offset = 0;

  private nextNote = 0;

  @Prop() file: File | null = null;

  @Prop() playText: string = 'Play';

  @Prop() pauseText: string = 'Pause';

  @Prop() errorText: string = 'Could not read this MIDI file';

  @State() private duration: number = 0;

  @State() private position: number = 0;

  @State() private playing: boolean = false;

  @State() private failed: boolean = false;

  @Watch('file')
  async onFileChange(newFile: File | null) {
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
      const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as ArrayBuffer);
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
    } catch (e) {
      this.failed = true;
    }
  }

  componentWillLoad() {
    return this.onFileChange(this.file);
  }

  disconnectedCallback() {
    this.stop();
    this.context?.close();
    this.context = null;
  }

  private currentPosition(): number {
    return this.context && this.playing ? this.context.currentTime - this.startedAt : this.offset;
  }

  private play() {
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

  private startAt(position: number) {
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

  private tick() {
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

  private schedule(note: MidiNote) {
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
  private silence() {
    window.clearInterval(this.timer);
    this.output?.disconnect();
    this.output = null;
  }

  private pause() {
    this.offset = this.currentPosition();
    this.stop();
  }

  private stop() {
    if (this.playing) {
      this.offset = this.currentPosition();
    }
    this.silence();
    this.playing = false;
  }

  private seek(position: number) {
    this.position = position;
    if (this.playing) {
      this.startAt(position);
    } else {
      this.offset = position;
    }
  }

  private format(seconds: number): string {
    const total = Math.floor(seconds);
    return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
  }

  render() {
    if (this.failed) {
      return (
        <Host>
          <p class="error">{this.errorText}</p>
        </Host>
      );
    }
    const label = this.playing ? this.pauseText : this.playText;
    return (
      <Host>
        <div class="player">
          <button type="button" aria-label={label} title={label} disabled={!this.notes.length} onClick={() => (this.playing ? this.pause() : this.play())}>
            <ion-icon name={this.playing ? 'pause' : 'play'}></ion-icon>
          </button>
          <input
            type="range"
            min="0"
            max={this.duration}
            step="0.1"
            value={this.position}
            disabled={!this.notes.length}
            onInput={(e) => this.seek(parseFloat((e.target as HTMLInputElement).value))}
          />
          <span class="time">
            {this.format(this.position)} / {this.format(this.duration)}
          </span>
        </div>
      </Host>
    );
  }
}
