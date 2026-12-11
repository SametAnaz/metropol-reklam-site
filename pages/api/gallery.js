import prisma from "../../lib/db";
import { ALL_CATEGORIES } from "../../lib/categories";

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { page = 1, limit = 8, category } = req.query;
    if (![page, limit].every(value => (typeof value === 'number' || typeof value === 'string') &&
        /^-?\d+$/.test(value) && Number.isSafeInteger(Number(value)))) {
      return res.status(400).json({ message: 'Geçersiz sayfalama' });
    }
    const pageNumber = Math.max(1, Number(page));
    const limitNumber = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNumber - 1) * limitNumber;
    if (!Number.isInteger(skip) || skip > 2147483647 ||
        (category !== undefined && !ALL_CATEGORIES.some(item => item.id === category))) {
      return res.status(400).json({ message: 'Geçersiz sayfalama veya kategori' });
    }

    const where = {
      isActive: true,
      ...(category && category !== 'all' && { category })
    };

    const [images, totalCount] = await Promise.all([
      prisma.gallery.findMany({
        where,
        orderBy: { order: 'asc' },
        skip,
        take: limitNumber,
        select: {
          id: true,
          title: true,
          description: true,
          imagePath: true,
          blobUrl: true,
          category: true,
          isActive: true,
          order: true,
          createdAt: true,
          updatedAt: true
        }
      }),
      prisma.gallery.count({ where })
    ]);

    const totalPages = Math.ceil(totalCount / limitNumber);

    return res.status(200).json({
      images,
      pagination: {
        currentPage: pageNumber,
        totalPages,
        totalCount,
        hasNext: pageNumber < totalPages,
        hasPrev: pageNumber > 1
      }
    });
  } catch (error) {
    console.error('Gallery public fetch error:', error);
    return res.status(500).json({ message: 'Galeri verileri alınamadı' });
  }
}
