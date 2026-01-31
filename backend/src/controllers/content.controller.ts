import { Request, Response } from 'express';
import { prisma } from '../lib/prisma.js';

export const getArticles = async (req: any, res: Response) => {
  try {
    const user = req.user; 
    let limit = user.membership === 'A' ? 3 : (user.membership === 'B' ? 10 : undefined);

    const articles = await prisma.article.findMany({
      take: limit,
      orderBy: { createdAt: 'asc' }
    });

    res.status(200).json({
      message:"Success get articles",
      membership: user.membership,
      count: articles.length,
      data: articles
    });
  } catch (error) {
    res.status(500).json({ message: "Error ambil artikel" });
  }
};

export const getVideos = async (req: any, res: Response) => {
  try {
    const user = req.user;
    let limit = user.membership === 'A' ? 3 : (user.membership === 'B' ? 10 : undefined);

    const videos = await prisma.video.findMany({
      take: limit,
      orderBy: { createdAt: 'asc' }
    });

    res.status(200).json({
      message:"Succses get videos",
      membership: user.membership,
      count: videos.length,
      data: videos
    });
  } catch (error) {
    res.status(500).json({ message: "Error ambil video" });
  }
};