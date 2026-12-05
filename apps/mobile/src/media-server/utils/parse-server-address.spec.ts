import { describe, expect, it } from 'vitest';
import { parseServerAddress } from './parse-server-address.ts';

describe('parseServerAddress', () => {
  it.for([
    ['192.168.1.10:8080', 'http://192.168.1.10:8080'],
    ['  192.168.1.10:8080  ', 'http://192.168.1.10:8080'],
    ['nas.local', 'http://nas.local'],
    ['http://192.168.1.10:8080/', 'http://192.168.1.10:8080'],
    ['https://example.com/ofo/', 'https://example.com/ofo'],
  ])('should accept "%s" as "%s"', ([text, address]) => {
    // when
    const result = parseServerAddress(text!);

    // then
    expect(result).toBe(address);
  });

  it.for([
    '',
    'serwer domowy',
    'http://',
    'ftp://192.168.1.10',
    '192.168.1',
    '192.168.1.300',
    '192.168.1.10:99999',
    'http://user:password@192.168.1.10',
  ])('should reject "%s"', text => {
    // when
    const result = parseServerAddress(text);

    // then
    expect(result).toBeNull();
  });
});
