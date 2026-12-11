import { integer, requireAdmin, sameOrigin } from '../../../lib/apiAuth';
import prisma from "../../../lib/db";

function validBlobUrl(value) {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && /^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/i.test(url.hostname)
      && !url.username && !url.password && !url.port;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (!await requireAdmin(req, res)) return;
  if (req.method !== 'GET' && !sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });

  switch (req.method) {
    case 'GET':
      try {
        // Parse pagination parameters
        const page = integer(req.query.page ?? 1);
        const limit = integer(req.query.limit ?? 12);
        const category = req.query.category ?? '';
        if (!(page > 0 && limit > 0 && limit <= 100) || (page - 1) * limit > 2147483647 || typeof category !== 'string') {
          return res.status(400).json({ message: 'Geçersiz sorgu' });
        }
        
        // Calculate skip value
        const skip = (page - 1) * limit;
        
        // Prepare where condition for filtering by category
        const where = {};
        if (category && category !== 'all') {
          where.category = category;
        }
        
        // Get total count for pagination
        const totalCount = await prisma.gallery.count({
          where
        });
        
        // Fetch images with pagination
        const images = await prisma.gallery.findMany({
          where,
          orderBy: { order: 'asc' },
          skip,
          take: limit
        });
        
        // Return images with pagination metadata
        return res.status(200).json({
          data: images,
          pagination: {
            total: totalCount,
            page,
            limit,
            totalPages: Math.ceil(totalCount / limit)
          }
        });
      } catch (error) {
        console.error('Gallery fetch error:', error);
        return res.status(500).json({ message: 'Galeri verileri alınamadı' });
      }

    case 'POST':
      try {
        const { title, description, imagePath, blobUrl, category, isActive, order } = req.body || {};
        if (!validBlobUrl(blobUrl) || typeof title !== 'string' || typeof imagePath !== 'string' ||
            (description != null && typeof description !== 'string') || (category != null && typeof category !== 'string') ||
            (isActive !== undefined && typeof isActive !== 'boolean') || !Number.isInteger(integer(order ?? 0))) {
          return res.status(400).json({ message: 'Geçersiz resim bilgileri' });
        }
        const newImage = await prisma.gallery.create({
          data: { 
            title, 
            description, 
            imagePath, 
            blobUrl,
            category, 
            isActive: isActive === undefined ? true : isActive,
            order: integer(order ?? 0)
          }
        });
        return res.status(201).json(newImage);
      } catch (error) {
        console.error('Gallery create error:', error);
        return res.status(500).json({ message: 'Resim eklenemedi' });
      }

    case 'PUT':
      try {
        const { id, title, description, category, order, isActive } = req.body || {};
        if (!(integer(id) > 0) || (title !== undefined && typeof title !== 'string') ||
            (description != null && typeof description !== 'string') || (category != null && typeof category !== 'string') ||
            (isActive !== undefined && typeof isActive !== 'boolean') || (order !== undefined && !Number.isInteger(integer(order)))) {
          return res.status(400).json({ message: 'Geçersiz resim bilgileri' });
        }
        const updatedImage = await prisma.gallery.update({
          where: { id: integer(id) },
          data: { 
            title, 
            description, 
            category, 
            order: order === undefined ? undefined : integer(order),
            isActive 
          }
        });
        return res.status(200).json(updatedImage);
      } catch (error) {
        console.error('Gallery update error:', error);
        return res.status(500).json({ message: 'Resim güncellenemedi' });
      }

    case 'DELETE':
      try {
        const { id } = req.query;
        if (!(integer(id) > 0)) return res.status(400).json({ message: 'Geçersiz resim kimliği' });
        await prisma.gallery.delete({
          where: { id: integer(id) }
        });
        return res.status(200).json({ message: 'Resim silindi' });
      } catch (error) {
        console.error('Gallery delete error:', error);
        return res.status(500).json({ message: 'Resim silinemedi' });
      }

    default:
      return res.status(405).json({ message: 'Method not allowed' });
  }
}
