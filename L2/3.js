function whatCentury(year) {
  const numYear = parseInt(year, 10);
  const century = Math.ceil(numYear / 100);

  let suffix = 'th';
  if (century % 100 < 11 || century % 100 > 13) {
    switch (century % 10) {
      case 1: suffix = 'st'; break;
      case 2: suffix = 'nd'; break;
      case 3: suffix = 'rd'; break;
    }
  }

  return `${century}${suffix}`;
}
