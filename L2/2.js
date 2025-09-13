function ipv4Parser(ip, mask) {
  const ipOctets = ip.split('.').map(Number);
  const maskOctets = mask.split('.').map(Number);

  const networkBlock = [];
  const hostIdentifier = [];

  for (let i = 0; i < 4; i++) {
    const netPart = ipOctets[i] & maskOctets[i];
    const hostPart = ipOctets[i] & (~maskOctets[i] & 255);
    networkBlock.push(netPart);
    hostIdentifier.push(hostPart);
  }

  return [networkBlock.join('.'), hostIdentifier.join('.')];
}