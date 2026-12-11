import { integer, requireAdmin, sameOrigin } from '../../../../lib/apiAuth';
import prisma from '../../../../lib/db';
import { deleteImage } from '../../../../lib/blob';

export default async function handler(req, res) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });
  if (!await requireAdmin(req, res)) return;
  try {
    const id = integer(req.query.id);
    
    if (!(id > 0)) {
      return res.status(400).json({ message: 'Invalid image ID' });
    }
    
    // Veritabanından resim bilgisini al
    const image = await prisma.gallery.findUnique({
      where: { id },
    });

    if (!image) {
      return res.status(404).json({ message: 'Image not found' });
    }

    // Eğer blob URL varsa, Vercel Blob'dan resmi sil
    if (image.blobUrl) {
      await deleteImage(image.blobUrl);
    }

    // Veritabanından kaydı sil
    await prisma.gallery.delete({
      where: { id },
    });

    return res.status(200).json({ 
      success: true,
      message: 'Image deleted successfully' 
    });
  } catch (error) {
    console.error('Delete error:', error);
    return res.status(500).json({ 
      message: 'Error deleting image'
    });
  }
}
