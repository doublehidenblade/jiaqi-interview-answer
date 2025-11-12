let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (buf += c));
process.stdin.on("end", () => {
  const lines = buf.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) process.exit(1);

  const [Nstr, Sstr] = lines[0].trim().split(/\s+/);
  const N = Number(Nstr), S = Number(Sstr);

  // Initialize N x N canvas with placeholder
  const canvas = Array.from({ length: N }, () => Array(N).fill(" "));

  for (let k = 1; k <= S; k++) {
    const parts = lines[k].trim().split(/\s+/);
    const C = parts[0];              // uppercase letter color
    const L1 = Number(parts[1]);     // row start
    const R1 = Number(parts[2]);     // col start
    const L2 = Number(parts[3]);     // row end (inclusive)
    const R2 = Number(parts[4]);     // col end (inclusive)

    for (let r = L1; r <= L2; r++) {
      for (let c = R1; c <= R2; c++) {
        canvas[r][c] = C;
      }
    }
  }

  // Output N lines of N uppercase letters
  for (let r = 0; r < N; r++) {
    console.log(canvas[r].join(""));
  }
});
