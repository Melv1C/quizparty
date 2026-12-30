import { describe, expect, it } from 'vite-plus/test';

import { addressOf } from './address';

const PROXY = '::ffff:10.0.1.5';

describe(addressOf, () => {
  it.each([
    { sent: '203.0.113.9', address: '203.0.113.9' },
    { sent: '1.2.3.4, 203.0.113.9', address: '203.0.113.9' },
    { sent: null, address: '10.0.1.5' },
    { sent: '', address: '10.0.1.5' },
  ])('takes what the proxy adds last: $sent gives $address', ({ sent, address }) => {
    expect(addressOf(sent, PROXY)).toBe(address);
  });

  it.each([
    ['2001:db8:1:2::1', '2001:db8:1:2:aaaa:bbbb:cccc:dddd'],
    ['2001:db8::1', '2001:0DB8:0:0:5::'],
    ['::1', '0:0:0:0:0:0:0:2'],
  ])('counts %s and %s as one network', (one, other) => {
    expect(addressOf(one, PROXY)).toBe(addressOf(other, PROXY));
  });

  it.each([
    ['2001:db8:1:2::1', '2001:db8:1:3::1'],
    ['2001:db8::1', '2001:db8:0:1::1'],
    ['::ffff:192.0.2.1', '::ffff:192.0.2.2'],
  ])('tells %s from %s', (one, other) => {
    expect(addressOf(one, PROXY)).not.toBe(addressOf(other, PROXY));
  });
});
