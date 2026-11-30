const prefix = "You are a tutor. Answer in one paragraph.";
const calls = 200;

function run(keyFn) {
  const cache = new Map();
  let hits = 0;
  let misses = 0;
  for (let tick = 0; tick < calls; tick++) {
    const suffix = `Question ${tick}`;
    const key = keyFn(prefix, suffix, tick);
    if (cache.has(key)) hits += 1;
    else {
      misses += 1;
      cache.set(key, prefix.length + suffix.length);
    }
  }
  return { hits, misses, entries: cache.size };
}

const broken = run((pre, suf, tick) => `${pre}\n${suf}\n${tick}`);
const fixed = run((pre) => pre);

console.log(JSON.stringify({
  calls,
  prefixLength: prefix.length,
  note: "tick stands in for a timestamp. Date.now() can repeat inside one millisecond, which would hide the miss. The counter makes every broken key unique.",
  broken,
  fixed,
}, null, 2));
