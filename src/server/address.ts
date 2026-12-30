const MAPPED_IPV4 = /^::ffff:(?<ipv4>[\d.]+)$/iu;

const NETWORK_GROUPS = 4;
const GROUPS = 8;

const networkOf = (address: string) => {
  const ipv4 = MAPPED_IPV4.exec(address)?.groups?.ipv4;

  if (ipv4 !== undefined || !address.includes(':')) {
    return ipv4 ?? address;
  }

  const [start = [], end = []] = address
    .split('::')
    .map(part => part.split(':').filter(group => group !== ''));

  const zeros = Array.from({ length: GROUPS - start.length - end.length }, () => '0');

  return [...start, ...zeros, ...end]
    .slice(0, NETWORK_GROUPS)
    .map(group => Number.parseInt(group, 16).toString(16))
    .join(':');
};

/**
 * Whose fair share a connection counts for: the visitor's own IPv4 address or IPv6 /64 network, which `forwardedFor`,
 * the `X-Forwarded-For` header, tells behind the proxy. Without a proxy, `direct` is the visitor.
 */
export const addressOf = (forwardedFor: string | null, direct: string) => {
  // WARNING: only the last address comes from the proxy, a visitor can write the others
  const visitor = forwardedFor?.split(',').at(-1)?.trim();

  return networkOf(visitor || direct);
};
