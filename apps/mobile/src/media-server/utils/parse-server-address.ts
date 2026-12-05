const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);

export const parseServerAddress = (text: string): string | null => {
  const trimmed = text.trim();
  const address = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;

  if (!URL.canParse(address)) {
    return null;
  }

  const url = new URL(address);

  if (!ALLOWED_PROTOCOLS.has(url.protocol) || url.username || url.password) {
    return null;
  }

  // `URL` completes a partial IP address, e.g. `192.168.1` becomes `192.168.0.1`
  if (/^[\d.]+$/.test(url.hostname) && !address.includes(url.hostname)) {
    return null;
  }

  return `${url.origin}${url.pathname}`.replace(/\/+$/, '');
};
