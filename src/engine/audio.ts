// Filtered stereo noise with a slowly varying cutoff suggests rippling water.
export function ambience() {
  let ctx: AudioContext | undefined,
    enabled = false;
  async function toggle() {
    if (!ctx) {
      ctx = new AudioContext();
      const buffer = ctx.createBuffer(2, ctx.sampleRate * 5, ctx.sampleRate);
      for (let i = 0; i < 2; i++) {
        const b = buffer.getChannelData(i);
        for (let j = 0; j < b.length; j++) b[j] = Math.random() * 2 - 1;
      }
      const sound = ctx.createBufferSource();
      sound.buffer = buffer;
      sound.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.frequency.value = 360;
      const lfo = ctx.createOscillator(),
        depth = ctx.createGain(),
        gain = ctx.createGain();
      lfo.frequency.value = 0.145;
      depth.gain.value = 136;
      gain.gain.value = 0.17;
      lfo.connect(depth).connect(filter.frequency);
      lfo.start();
      sound.connect(filter).connect(gain).connect(ctx.destination);
      sound.start();
    }
    enabled = !enabled;
    if (enabled) await ctx.resume();
    else await ctx.suspend();
    return enabled;
  }
  return {
    toggle,
    background() {
      if (enabled) document.hidden ? ctx?.suspend() : ctx?.resume();
    },
    dispose() {
      ctx?.close();
    },
  };
}
