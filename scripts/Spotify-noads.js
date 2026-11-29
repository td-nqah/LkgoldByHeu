// Unified Spotify protobuf ad remover for search (browsita), home (casita), and scroll (scrollsita).
const UNKNOWN_FIELD = 1000;
const MAX_DEPTH = 3;
const HOME_AD_NAME = /\|(?:brand-ad|hpto|[a-z0-9-]*-ad)$/;
const HOME_AD_FIELDS = new Set([20, 21]);

function readVarint(buf, pos) {
  let value = 0, shift = 0;
  for (;;) {
    if (pos >= buf.length) throw new Error("truncated varint");
    const byte = buf[pos++];
    value += (byte & 0x7f) * Math.pow(2, shift);
    if ((byte & 0x80) === 0) return { value, pos };
    shift += 7;
  }
}

function writeVarint(value) {
  const out = [];
  while (value >= 0x80) {
    out.push((value % 0x80) | 0x80);
    value = Math.floor(value / 0x80);
  }
  out.push(value);
  return out;
}

function concat(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}

function parseFields(buf) {
  const fields = [];
  let pos = 0;
  while (pos < buf.length) {
    const start = pos, key = readVarint(buf, pos);
    const no = Math.floor(key.value / 8), wire = key.value % 8;
    pos = key.pos;
    let payloadStart = -1, payloadEnd = -1;
    if (wire === 0) pos = readVarint(buf, pos).pos;
    else if (wire === 1) pos += 8;
    else if (wire === 5) pos += 4;
    else if (wire === 2) {
      const len = readVarint(buf, pos);
      payloadStart = len.pos;
      payloadEnd = len.pos + len.value;
      pos = payloadEnd;
    } else throw new Error("unsupported wire type " + wire);
    if (pos > buf.length) throw new Error("truncated field");
    fields.push({ no, wire, raw: buf.subarray(start, pos), payloadStart, payloadEnd });
  }
  return fields;
}

function wrap(no, payload) {
  return concat([Uint8Array.from(writeVarint(no * 8 + 2)), Uint8Array.from(writeVarint(payload.length)), payload]);
}

function renameField(buf, depth, matches) {
  const fields = parseFields(buf);
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (f.wire !== 2) continue;
    const payload = buf.subarray(f.payloadStart, f.payloadEnd);
    let replacement = null;
    if (matches(f, payload)) replacement = wrap(UNKNOWN_FIELD, payload);
    else if (depth < MAX_DEPTH) {
      try {
        const inner = renameField(payload, depth + 1, matches);
        if (inner) replacement = wrap(f.no, inner);
      } catch (_) {}
    }
    if (replacement) return concat(fields.map((g, j) => (j === i ? replacement : g.raw)));
  }
  return null;
}

function describeHomeSection(section) {
  let r = readVarint(section, 0);
  if (r.value !== 0x0a) return null;
  r = readVarint(section, r.pos);
  const headerEnd = r.pos + r.value;
  let name = "";
  for (let i = r.pos; i < headerEnd; i++) name += String.fromCharCode(section[i]);
  let contentField = -1;
  if (headerEnd < section.length) contentField = Math.floor(readVarint(section, headerEnd).value / 8);
  return { name, contentField };
}

function stripHomeAds(body) {
  let r = readVarint(body, 0);
  if (r.value !== 0x0a) return null;
  r = readVarint(body, r.pos);
  const listStart = r.pos, listEnd = listStart + r.value;
  if (listEnd > body.length) return null;

  const kept = [];
  let removed = 0, pos = listStart;
  while (pos < listEnd) {
    const itemStart = pos, key = readVarint(body, pos);
    if ((key.value & 7) !== 2) return null;
    const len = readVarint(body, key.pos), itemEnd = len.pos + len.value;
    if (itemEnd > listEnd) return null;
    const info = key.value === 0x0a ? describeHomeSection(body.subarray(len.pos, itemEnd)) : null;
    if (info && (HOME_AD_NAME.test(info.name) || HOME_AD_FIELDS.has(info.contentField))) removed++;
    else kept.push(body.subarray(itemStart, itemEnd));
    pos = itemEnd;
  }
  if (removed === 0) return null;

  const newListLen = kept.reduce((n, item) => n + item.length, 0);
  return concat([Uint8Array.from([0x0a, ...writeVarint(newListLen)]), ...kept, body.subarray(listEnd)]);
}

try {
  const url = ($request && $request.url) || "";
  const body = $response.body;
  const bytes = body instanceof Uint8Array ? body : new Uint8Array(body);
  let out = null;
  if (url.includes("/browsita/")) out = renameField(bytes, 0, (f, p) => f.no === 6 && p.length > 12000);
  else if (url.includes("/scrollsita/")) out = renameField(bytes, 0, (f) => f.no === 30);
  else if (url.includes("/casita/")) out = stripHomeAds(bytes);
  $done(out ? { body: out } : {});
} catch (_) {
  $done({});
}
