function findMissing(list) {
  list.sort((a, b) => a - b);

  const n = list.length + 1; 
  const first = list[0];
  const last = list[list.length - 1];
  const expectedSum = (n * (first + last)) / 2;
  const actualSum = list.reduce((acc, val) => acc + val, 0);

  return expectedSum - actualSum;
}
