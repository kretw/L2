function primeFactors(n) {
  const factors = new Map();
  let divisor = 2;

  while (n > 1) {
    let count = 0;
    while (n % divisor === 0) {
      count++;
      n /= divisor;
    }
    if (count > 0) {
      factors.set(divisor, count);
    }
    divisor++;
    if (divisor * divisor > n && n > 1) {
      factors.set(n, 1);
      break;
    }
  }

  return Array.from(factors.entries())
    .map(([prime, count]) => count === 1 ? `(${prime})` : `(${prime}**${count})`)
    .join('');
}