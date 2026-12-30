import { byId, closest } from "./dom";
import { KEYS, read, write } from "./storage";

const CONTROLS = "button, a, select, summary, label";
let isOn = read(KEYS.sounds) === "on";
let audio: AudioContext | undefined;

function tick() {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const level = audio.createGain();
  tone.type = "triangle";
  tone.frequency.setValueAtTime(1500, now);
  tone.frequency.exponentialRampToValueAtTime(380, now + 0.045);
  level.gain.setValueAtTime(0.0001, now);
  level.gain.exponentialRampToValueAtTime(0.045, now + 0.004);
  level.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
  tone.connect(level).connect(audio.destination);
  tone.start(now);
  tone.stop(now + 0.07);
}

function render() {
  const button = byId("btnSfx");
  button.ariaPressed = String(isOn);
  const state = button.querySelector(".hw-state");
  if (state) state.textContent = `SFX: ${isOn ? "ON" : "OFF"}`;
}

export function startSounds() {
  render();
  byId("btnSfx").addEventListener("click", () => {
    isOn = !isOn;
    write(KEYS.sounds, isOn ? "on" : "off");
    render();
    if (isOn) tick();
  });
  document.addEventListener("click", (e) => {
    if (isOn && closest(e, CONTROLS) && !closest(e, "#btnSfx")) tick();
  });
  document.addEventListener("change", (e) => {
    if (isOn && closest(e, "select")) tick();
  });
}
