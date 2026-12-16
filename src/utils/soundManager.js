import { Howl, Howler } from 'howler';

const toLoad = [
  { id: 'ambiance', path: './assets/sounds/ambiance.mp3', volume: 0.1, loop: true },
  { id: 'gift', path: './assets/sounds/gift.mp3', volume: 0.18, loop: false },
];

class SoundManager {
  constructor() {
    if (SoundManager._instance) return SoundManager._instance;
    SoundManager._instance = this;
    this.sounds = {};
    this.loaded = 0;
    this.volume = 1;
    this.mute = false;
    this._listeners = {};
  }

  on(event, fn) {
    (this._listeners[event] ||= []).push(fn);
  }

  emit(event, payload) {
    (this._listeners[event] || []).forEach((fn) => fn(payload));
  }

  load() {
    toLoad.forEach((item) => this.createSound(item.id, item.path, item.volume, item.loop));
  }

  onLoad() {
    this.loaded += 1;
    this.emit('load', this.loaded / toLoad.length);
  }

  createSound(id, path, volume = 1, loop = false) {
    if (this.sounds[id]) return this.sounds[id];
    this.sounds[id] = {
      audio: new Howl({
        src: [path],
        loop,
        volume,
        onload: () => this.onLoad(),
      }),
      volume,
      timer: null,
    };
    return this.sounds[id];
  }

  playSound(id, fadeIn = false, volumeOverride) {
    const entry = this.sounds[id];
    if (!entry) return;
    if (entry.timer) clearTimeout(entry.timer);
    if (typeof volumeOverride === 'number') entry.volume = volumeOverride;
    if (!entry.audio.playing()) {
      entry.audio.play();
    }
    const targetVol = this.mute ? 0 : entry.volume;
    entry.audio.fade(0, targetVol, fadeIn ? 2000 : 0);
  }

  stopSound(id, fadeSeconds = 2) {
    const entry = this.sounds[id];
    if (!entry) return;
    entry.audio.fade(entry.volume, 0, fadeSeconds * 1000);
    entry.timer = setTimeout(() => {
      entry.audio.stop();
    }, fadeSeconds * 1000);
  }

  duckAmbiance(duck) {
    const entry = this.sounds.ambiance;
    if (!entry || this.mute) return;
    entry.audio.fade(entry.audio.volume(), duck ? 0.02 : entry.volume, 400);
  }

  setMute(mute) {
    this.mute = mute;
    Howler.mute(mute);
    for (const key of Object.keys(this.sounds)) {
      const entry = this.sounds[key];
      if (mute) entry.audio.fade(entry.volume, 0, 500);
      else entry.audio.fade(0, entry.volume, 500);
    }
  }

  isMute() {
    return this.mute === true;
  }
}

export const sm = new SoundManager();
