function hasTwoCubeSums(n) {
	const cubePairs = new Map();
  
  for (let a = 1; a * a * a < n; a++) {
    for (let b = a + 1; b * b * b < n; b++) {
      const sum = a ** 3 + b ** 3;
      if (sum === n) {
        const key = `${a},${b}`;
        cubePairs.set(key, [a, b]);
      }
    }
  }


 const pairs = Array.from(cubePairs.values());

  for (let i = 0; i < pairs.length; i++) {
    for (let j = i + 1; j < pairs.length; j++) {
      const [a, b] = pairs[i];
      const [c, d] = pairs[j];
      const all = new Set([a, b, c, d]);
      if (all.size === 4) {
        return true;
      }
    }
  }

  return false;
}
