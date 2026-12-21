// Keep idle, paused and hidden time out of the rolling display. Report actual
// foreground frame intervals, including stalls. This is not a GPU timer.
export class FrameWindow {
  private elapsed = 0;
  private times: number[] = [];
  reset() {
    this.elapsed = 0;
    this.times.length = 0;
  }
  sample(dt: number) {
    if (dt <= 0) {
      this.reset();
      return;
    }
    this.elapsed += dt;
    this.times.push(dt * 1000);
    if (this.elapsed < 1.35) return;
    const fps = this.times.length / this.elapsed;
    this.times.sort((a, b) => a - b);
    const p95 = this.times[Math.ceil(0.95 * this.times.length) - 1];
    this.reset();
    return { fps, p95 };
  }
}
