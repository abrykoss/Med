import prisma from '../db/prisma';
import { AppError } from '../errors/AppError';

const select = { id: true, name: true, email: true, role: true, passwordHash: false };

export const userService = {
    getAll: () => prisma.user.findMany({ select }),

    getById: async (id: string) => {
        const user = await prisma.user.findUnique({ where: { id }, select });
        if (!user) throw new AppError('User not found', 404);
        return user;
    },

    getMe: async (id: string) => {
        const user = await prisma.user.findUnique({ where: { id }, select });
        if (!user) throw new AppError('User not found', 404);
        return user;
    },

    updateMe: async (id: string, data: { name?: string; email?: string }) => {
        const user = await prisma.user.findUnique({ where: { id } });
        if (!user) throw new AppError('User not found', 404);

        if (data.email && data.email !== user.email) {
            const existing = await prisma.user.findUnique({ where: { email: data.email } });
            if (existing) throw new AppError('Email already in use', 409);
        }

        return prisma.user.update({ where: { id }, data, select });
    },
};