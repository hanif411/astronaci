import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";

export const register = async (req: Request, res: Response) => {
    try {
        const { email, password, name, membership } = req.body;

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return res.status(400).json({ message: "Email sudah terdaftar!" });

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const user = await prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
                membershipType: membership || 'A'
            }
        });

        res.status(201).json({
            message: "Success create user",
            data: { email: user.email, name: user.name, membership: user.membershipType }
        });
    } catch (error) {
        res.status(500).json({ message: "Register gagal", error: (error as Error).message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !user.password) {
            return res.status(401).json({ message: "Email atau Password salah!" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Email atau Password salah!" });

        const token = jwt.sign(
            { id: user.id, membership: user.membershipType },
            process.env.JWT_SECRET!,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: "Login Berhasil",
            token,
            user: { name: user.name, membership: user.membershipType }
        });
    } catch (error) {
        res.status(500).json({ message: "Login gagal" });
    }
};