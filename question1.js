let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => buf += chunk);
process.stdin.on("end", () => {
  const lines = buf.trim().split(/\r?\n/);
  const N = parseInt(lines[0], 10);

  // Create an array of booleans indexed by A–Z
  const seen = new Array(26).fill(false);
  let count = 0;

  for (let i = 1; i <= N; i++) {
    const row = lines[i].trim();
    for (let j = 0; j < row.length; j++) {
      const c = row[j];
      const idx = c.charCodeAt(0) - 65;  // 'A' = 65
      if (!seen[idx]) {
        seen[idx] = true;
        count++;
      }
    }
  }

  console.log(count);
});