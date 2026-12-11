import { randomUUID } from 'crypto';
import { put } from '@vercel/blob';
import { requireAdmin, sameOrigin } from '../../../lib/apiAuth';

export const config = { api: { bodyParser: false } };
const maxBytes = 8 * 1024 * 1024;
const extensions = new Map(Object.entries({
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif'
}));

// Check the container signature as well as the client-supplied MIME type.
function matchesImageType(buffer, extension) {
  switch (extension) {
    case 'jpg': return buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
    case 'png': return buffer.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
    case 'gif': return ['GIF87a', 'GIF89a'].includes(buffer.toString('latin1', 0, 6));
    case 'webp': return buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP';
    case 'avif': {
      if (buffer.length < 16 || buffer.toString('latin1', 4, 8) !== 'ftyp') return false;
      const end = buffer.readUInt32BE(0);
      if (end < 16 || end > buffer.length) return false;
      for (let offset = 8; offset + 4 <= end; offset += 4) {
        if (offset !== 12 && ['avif', 'avis'].includes(buffer.toString('latin1', offset, offset + 4))) return true;
      }
      return false;
    }
    default: return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Geçersiz kaynak' });
  if (!await requireAdmin(req, res)) return;
  const contentType = req.headers['content-type'];
  const extension = extensions.get(contentType);
  if (!extension) return res.status(415).json({ error: 'Desteklenmeyen resim türü' });
  if (Number(req.headers['content-length']) > maxBytes) {
    return res.status(413).json({ error: 'Dosya 8 MB sınırını aşıyor' });
  }
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req.iterator({ destroyOnReturn: false })) {
      size += chunk.length;
      if (size > maxBytes) return res.status(413).json({ error: 'Dosya 8 MB sınırını aşıyor' });
      chunks.push(chunk);
    }
    if (!size) return res.status(400).json({ error: 'Dosya boş' });
    const image = Buffer.concat(chunks, size);
    if (!matchesImageType(image, extension)) return res.status(415).json({ error: 'Geçersiz resim biçimi' });
    const blob = await put(`gallery/${randomUUID()}.${extension}`, image, {
      access: 'public', contentType, addRandomSuffix: false
    });
    return res.status(200).json(blob);
  } catch (error) {
    console.error('Blob upload error:', error);
    return res.status(500).json({ error: 'Resim yüklenemedi' });
  }
}
