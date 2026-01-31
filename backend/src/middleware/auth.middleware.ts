import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const verifyToken = (req: any, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) return res.status(401).json({ message: "Unauthenticated" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded; 
    next();
  } catch (error) {
    res.status(403).json({ message: "Token Invalid" });
  }
};

export const checkContentAccess = (req: any, res: Response, next: NextFunction) => {
    const { membership } = req.user;
    const contentId = parseInt(req.params.id);
    
    if (membership === 'A' && contentId > 3) {
        return res.status(403).json({ message: "Akses terbatas! Tipe A cuma boleh liat 3 artikel awal." });
    }
    
    if (membership === 'B' && contentId > 10) {
        return res.status(403).json({ message: "Akses terbatas! Tipe B cuma boleh liat 10 artikel awal." });
    }

    next();
};