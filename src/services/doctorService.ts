import prisma from '../db/prisma';
import { AppError } from '../errors/AppError';

export const doctorService = {
    getAll: () => prisma.doctorProfile.findMany({
        include: { user: { select: { id: true, name: true, email: true, role: true } } },
    }),

    getById: async (id: string) => {
        const doctor = await prisma.doctorProfile.findUnique({
            where: { id },
            include: { user: { select: { id: true, name: true, email: true, role: true } } },
        });
        if (!doctor) throw new AppError('Doctor not found', 404);
        return doctor;
    },

    create: async (data: { userId: string; specialization: string; description: string; pricePerHour: number }) => {
        const user = await prisma.user.findUnique({ where: { id: data.userId } });
        if (!user) throw new AppError('User not found', 404);
        if (user.role !== 'DOCTOR') throw new AppError('User must have DOCTOR role', 422);

        const existing = await prisma.doctorProfile.findUnique({ where: { userId: data.userId } });
        if (existing) throw new AppError('Doctor profile already exists for this user', 409);

        return prisma.doctorProfile.create({
            data,
            include: { user: { select: { id: true, name: true, email: true, role: true } } },
        });
    },

    update: async (id: string, data: Partial<{ specialization: string; description: string; pricePerHour: number }>) => {
        const doctor = await prisma.doctorProfile.findUnique({ where: { id } });
        if (!doctor) throw new AppError('Doctor not found', 404);

        return prisma.doctorProfile.update({
            where: { id },
            data,
            include: { user: { select: { id: true, name: true, email: true, role: true } } },
        });
    },

    delete: async (id: string) => {
    const doctor = await prisma.doctorProfile.findUnique({ where: { id } });
    if (!doctor) throw new AppError('Doctor not found', 404);

    await prisma.appointment.deleteMany({ where: { doctorProfileId: id } });

    return prisma.doctorProfile.delete({ where: { id } });
},
};