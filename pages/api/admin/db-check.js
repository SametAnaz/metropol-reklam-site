import { requireAdmin, sameOrigin } from '../../../lib/apiAuth';
import prisma from "../../../lib/db";

export default async function handler(req, res) {
  // Diagnostic endpoint to check database and log status
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Check authentication
    if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });
    const auth = await requireAdmin(req, res);
    if (!auth) return;

    const results = {
      connection: false,
      tableCount: 0,
      activityTable: false,
      userCount: 0,
      logCount: 0,
      testLogCreated: false,
    };

    try {
      // Test database connection
      await prisma.$queryRaw`SELECT 1`;
      results.connection = true;

      // List all tables
      const tables = await prisma.$queryRaw`SHOW TABLES`;
      results.tableCount = tables.length;
      
      // Check activity_logs table
      results.activityTable = tables.some(table => Object.values(table).includes('activity_logs'));
      
      // Count users
      results.userCount = await prisma.user.count();
      
      if (results.activityTable) {
        // Count logs if table exists
        results.logCount = await prisma.activityLog.count();
        
        // Create a test log entry
        const testLog = await prisma.activityLog.create({
          data: {
            userId: auth.user.id,
            action: 'system_check',
            details: 'Database system check performed',
            ipAddress: req.headers['x-forwarded-for'] || req.socket.remoteAddress || null,
            userAgent: req.headers['user-agent'] || null
          }
        });
        
        if (testLog && testLog.id) {
          results.testLogCreated = true;
        }
      }
    } catch (dbError) {
      console.error("Database diagnostic error:", dbError);
      return res.status(200).json(results);
    }
    
    return res.status(200).json(results);
    
  } catch (error) {
    console.error("API error:", error);
    return res.status(500).json({ message: 'Server error' });
  }
}
