// Task 3 strategy: 1 full-canvas paint with the most frequent color,
// then row-wise runs for all other colors.

let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", c => buf += c);
process.stdin.on("end", () => {
  const lines = buf.trim().split(/\r?\n/).filter(Boolean);
  const N = parseInt(lines[0], 10);
  const grid = [];

  for (let i = 0; i < N; i++) {
    grid.push((lines[1 + i] || "").replace(/\s+/g, "").split(""));
  }

  // 1) Find the most frequent color (base color)
  const freq = new Map();
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const ch = grid[r][c];
      freq.set(ch, (freq.get(ch) || 0) + 1);
    }
  }

  let base = null, best = -1;
  for (const [ch, f] of freq.entries()) {
    if (f > best) { best = f; base = ch; }
  }

  // 2) Collect steps: first the base fill, then row-wise runs for other colors
  const steps = [];
  // Base fill (whole canvas)
  steps.push(`${base} 0 0 ${N - 1} ${N - 1}`);

  // Row-wise runs for non-base colors
  for (let r = 0; r < N; r++) {
    let c = 0;
    while (c < N) {
      if (grid[r][c] === base) { c++; continue; }
      const color = grid[r][c];
      let start = c;
      while (c + 1 < N && grid[r][c + 1] === color) c++;
      const end = c;
      // Paint this 1-row run
      steps.push(`${color} ${r} ${start} ${r} ${end}`);
      c++;
    }
  }

  // Output
  console.log(steps.length);
  for (const s of steps) console.log(s);
});
