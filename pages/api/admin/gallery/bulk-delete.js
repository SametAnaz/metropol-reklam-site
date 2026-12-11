import { integer, requireAdmin, sameOrigin } from '../../../../lib/apiAuth';
import { deleteImage } from '../../../../lib/blob';
import prisma from "../../../../lib/db";

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Check authentication
    if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });
    if (!await requireAdmin(req, res)) return;

    const { ids } = req.body || {};

    // Validate the input
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Geçersiz istek, resim ID\'leri sağlanmadı' });
    }

    // Convert string IDs to numbers if needed
    const numericIds = ids.map(integer);
    if (numericIds.some(id => !(id > 0))) return res.status(400).json({ message: 'Geçersiz resim kimliği' });
    const images = await prisma.gallery.findMany({
      where: { id: { in: numericIds } }, select: { id: true, blobUrl: true }
    });
    // Keep each row until its blob has been removed, so failed deletions can be retried.
    let deletedCount = 0;
    for (const image of images) {
      if (image.blobUrl) await deleteImage(image.blobUrl);
      const result = await prisma.gallery.deleteMany({ where: { id: image.id } });
      deletedCount += result.count;
    }

    return res.status(200).json({ 
      message: `${deletedCount} resim başarıyla silindi`,
      deletedCount
    });
  } catch (error) {
    console.error('Bulk delete error:', error);
    return res.status(500).json({ message: 'Resimler silinirken bir hata oluştu' });
  }
}
