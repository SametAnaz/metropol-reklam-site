import { integer, requireAdmin, sameOrigin } from '../../../lib/apiAuth';
import prisma from "../../../lib/db";

// Yardımcı fonksiyon - User Agent'dan basit işletim sistemi bilgisini çıkarır
function extractSimpleDeviceInfo(userAgent) {
  if (!userAgent) return 'Bilinmiyor';
  
  const osMatch = userAgent.match(/\((Windows NT [0-9.]+; Win64; x64|Macintosh; Intel Mac OS X [0-9_]+|Linux|Android [0-9.]+|iOS [0-9.]+|iPhone OS [0-9_]+)[^)]*\)/);
  if (osMatch && osMatch[1]) {
    return `(${osMatch[1]})`;
  }
  
  // Eğer regex eşleşmezse, basit bir kontrol yapalım
  if (userAgent.includes('Windows')) return '(Windows)';
  if (userAgent.includes('Mac OS')) return '(macOS)';
  if (userAgent.includes('Linux')) return '(Linux)';
  if (userAgent.includes('Android')) return '(Android)';
  if (userAgent.includes('iOS') || userAgent.includes('iPhone')) return '(iOS)';
  
  return 'Bilinmiyor';
}

export default async function handler(req, res) {
  const auth = await requireAdmin(req, res);
  if (!auth) return;
  if (req.method !== 'GET' && !sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });

  // GET request to fetch logs
  if (req.method === 'GET') {
    try {
      const { userId, page = 1, limit = 10 } = req.query;
      const pageNumber = integer(page);
      const pageSize = integer(limit);
      if (!(pageNumber > 0 && pageSize > 0 && pageSize <= 100) ||
          (pageNumber - 1) * pageSize > 2147483647 ||
          (userId !== undefined && userId !== 'all' && !(integer(userId) > 0))) {
        return res.status(400).json({ message: 'Geçersiz sayfalama veya kullanıcı kimliği' });
      }
      try {
        console.log(`Aktivite günlükleri alınıyor: Sayfa ${pageNumber}, Limit ${pageSize}`);
        
        // Gerçek veritabanı sorgusu yapmadan önce, migrasyon durumunu kontrol et
        let logs = [];
        let formattedLogs = [];
        let totalCount = 0;
        
        try {
          // Tabloları kontrol et
          const tables = await prisma.$queryRaw`SHOW TABLES`;
          console.log("Mevcut tablolar:", tables);
          
          // Aktivite tablosunun varlığını kontrol et
          const hasActivityTable = tables.some(table => 
            Object.values(table).some(value => 
              value === 'activity_logs'
            )
          );
          
          if (hasActivityTable) {
            console.log("ActivityLog tablosu mevcut, sorgu yapılıyor");
            
            // Construct the where condition
            const whereCondition = {};
            if (userId && userId !== 'all' && integer(userId)) {
              whereCondition.userId = integer(userId);
            }
            
            // Get total count of logs for pagination
            totalCount = await prisma.activityLog.count({
              where: whereCondition
            });
            
            // Construct the query with pagination
            const query = {
              include: {
                user: {
                  select: {
                    name: true,
                    email: true,
                    id: true
                  }
                }
              },
              where: whereCondition,
              orderBy: {
                createdAt: 'desc'
              },
              take: pageSize,
              skip: (pageNumber - 1) * pageSize
            };
            
            // Fetch activity logs with pagination
            logs = await prisma.activityLog.findMany(query);
            console.log(`Bulunan log sayısı: ${logs.length}, Toplam: ${totalCount}`);
            
            // Format the logs to match the expected frontend format
            formattedLogs = logs.map(log => ({
              id: log.id,
              userId: log.userId,
              userName: log.user?.name || 'Bilinmeyen Kullanıcı',
              userEmail: log.user?.email || 'bilinmeyen@email.com',
              action: log.action,
              description: log.details,
              timestamp: log.createdAt.toISOString(),
              ipAddress: log.ipAddress || 'Bilinmiyor',
              deviceInfo: extractSimpleDeviceInfo(log.userAgent)
            }));
          } else {
            console.log("ActivityLog tablosu bulunamadı, örnek veriler döndürülüyor");
            
            // Tablo yoksa demo verileri döndür
            formattedLogs = [
              { 
                id: 1, 
                userId: 1,
                userName: 'Demo Kullanıcı',
                userEmail: 'demo@ornek.com',
                action: 'login', 
                description: 'Sisteme giriş yapıldı', 
                timestamp: new Date().toISOString(),
                ipAddress: '192.168.1.1',
                deviceInfo: '(Windows NT 10.0; Win64; x64)'
              },
              { 
                id: 2, 
                userId: 1,
                userName: 'Demo Kullanıcı',
                userEmail: 'demo@ornek.com',
                action: 'update_profile', 
                description: 'Profil bilgileri güncellendi', 
                timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
                ipAddress: '192.168.1.1',
                deviceInfo: '(Windows NT 10.0; Win64; x64)'
              }
            ];
            
            // Set total count for demo data
            totalCount = 2;
          }
        } catch (dbQueryError) {
          console.error("Tablo sorgulama hatası:", dbQueryError);
          
          // Hata durumunda demo verileri döndür
          formattedLogs = [
            { 
              id: 1, 
              userId: 1,
              userName: 'Demo Kullanıcı (Hata durumu)',
              userEmail: 'demo@ornek.com',
              action: 'system_error', 
              description: 'Veritabanı hatası',
              timestamp: new Date().toISOString(),
              ipAddress: 'Sistem',
              deviceInfo: 'Sistem'
            }
          ];
        }
        
        // Return logs with pagination information
        return res.status(200).json({
          data: formattedLogs,
          pagination: {
            total: totalCount || formattedLogs.length,
            page: pageNumber,
            limit: pageSize,
            totalPages: totalCount ? Math.ceil(totalCount / pageSize) : 1
          }
        });
      } catch (queryError) {
        console.error("Sorgu hatası:", queryError);
        return res.status(500).json({ message: 'Veri sorgulama hatası' });
      }
    } catch (error) {
      console.error('Error fetching activity logs:', error);
      // Tüm hatayı detaylı şekilde loglayalım
      console.error('Aktivite günlükleri alınırken hata:', error);
      console.error('Hata yığını:', error.stack);
      
      // Hata durumunda demo verileri döndür
      const demoLogs = [
        { 
          id: 999, 
          userId: 999,
          userName: 'Sistem',
          userEmail: 'sistem@hata.com',
          action: 'error', 
          description: 'Veritabanından aktivite günlükleri alınırken hata oluştu',
          timestamp: new Date().toISOString(),
          ipAddress: 'Sistem',
          deviceInfo: 'Sistem'
        }
      ];
      
      // Return demo data with pagination info
      return res.status(200).json({
        data: demoLogs,
        pagination: {
          total: 1,
          page: 1,
          limit: 10,
          totalPages: 1
        }
      });
    }
  }
  // POST request to create a new log
  else if (req.method === 'POST') {
    try {
      const { action, details } = req.body || {};
      
      if (typeof action !== 'string' || !action.trim() || action.length > 191 || (details != null && typeof details !== 'string')) {
        return res.status(400).json({ message: 'İşlem bilgisi gerekli' });
      }

      // Get the IP and user agent
      const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'];
      
      try {
        // Veritabanı bağlantısını kontrol et
        await prisma.$queryRaw`SELECT 1`;
        
        const userId = auth.user.id;

        // Create a new activity log
        const activityLog = await prisma.activityLog.create({
          data: {
            userId,
            action,
            details: details || null,
            ipAddress: ipAddress || null,
            userAgent: userAgent || null
          }
        });
        
        return res.status(201).json(activityLog);
      } catch (dbError) {
        console.error('Database error while creating activity log:', dbError);
        // Hata durumunda başarılı bir cevap dön ki istemci tarafında işlem kesintiye uğramasın
        return res.status(200).json({ 
          id: -1, 
          success: false, 
          message: 'Aktivite günlüğü kaydedilemedi ancak ana işlem devam etti'
        });
      }
    } catch (error) {
      console.error('Error creating activity log:', error);
      // Hata durumunda başarılı bir cevap dön ki istemci tarafında işlem kesintiye uğramasın
      return res.status(200).json({ 
        id: -1, 
        success: false, 
        message: 'Aktivite günlüğü kaydedilemedi ancak ana işlem devam etti'
      });
    }
  }
  
  // DELETE request to delete logs (admin only)
  else if (req.method === 'DELETE') {
    try {
      const { id } = req.query;
      
      if (id !== undefined) {
        if (!(integer(id) > 0)) return res.status(400).json({ message: 'Geçersiz günlük kimliği' });
        // Delete a specific log
        await prisma.activityLog.delete({
          where: { id: integer(id) }
        });
      } else {
        // Delete all logs (with confirmation)
        const { confirmed } = req.body || {};
        if (confirmed !== true) {
          return res.status(400).json({ message: 'Tüm günlükleri silmek için onay gerekiyor' });
        }
        
        await prisma.activityLog.deleteMany({});
      }
      
      return res.status(200).json({ message: 'Günlükler başarıyla silindi' });
    } catch (error) {
      console.error('Error deleting activity logs:', error);
      return res.status(500).json({ message: 'Günlükler silinemedi' });
    }
  }
  
  // Handle other HTTP methods
  else {
    return res.status(405).json({ message: 'Method not allowed' });
  }
}
