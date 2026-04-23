import prisma from '../db/prisma';
import { AppError } from '../errors/AppError';

export const appointmentService = {
    getAll: async (userId: string, role: string) => {
        if (role === 'ADMIN') {
            return prisma.appointment.findMany({
                include: {
                    patient: { select: { id: true, name: true, email: true, role: true } },
                    doctorProfile: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
                },
            });
        }

        if (role === 'DOCTOR') {
            const doctorProfile = await prisma.doctorProfile.findUnique({ where: { userId } });
            if (!doctorProfile) throw new AppError('Doctor profile not found', 404);
            return prisma.appointment.findMany({
                where: { doctorProfileId: doctorProfile.id },
                include: {
                    patient: { select: { id: true, name: true, email: true, role: true } },
                    doctorProfile: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
                },
            });
        }

        return prisma.appointment.findMany({
            where: { patientId: userId },
            include: {
                doctorProfile: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
            },
        });
    },

    getById: async (id: string, userId: string, role: string) => {
        const appointment = await prisma.appointment.findUnique({
            where: { id },
            include: {
                patient: { select: { id: true, name: true, email: true, role: true } },
                doctorProfile: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
            },
        });

        if (!appointment) throw new AppError('Appointment not found', 404);

        if (role === 'ADMIN') return appointment;

        if (role === 'DOCTOR') {
            const doctorProfile = await prisma.doctorProfile.findUnique({ where: { userId } });
            if (!doctorProfile || appointment.doctorProfileId !== doctorProfile.id) {
                throw new AppError('Appointment not found', 404);
            }
            return appointment;
        }

        if (appointment.patientId !== userId) throw new AppError('Appointment not found', 404);

        return appointment;
    },

    create: async (data: { doctorProfileId: string; date: string; notes?: string }, patientId: string) => {
        const doctor = await prisma.doctorProfile.findUnique({ where: { id: data.doctorProfileId } });
        if (!doctor) throw new AppError('Doctor not found', 404);

        return prisma.appointment.create({
            data: {
                patientId,
                doctorProfileId: data.doctorProfileId,
                date: new Date(data.date),
                notes: data.notes,
                status: 'PENDING',
            },
            include: {
                doctorProfile: { include: { user: { select: { id: true, name: true, email: true, role: true } } } },
            },
        });
    },

    cancel: async (id: string, userId: string, role: string) => {
        const appointment = await prisma.appointment.findUnique({ where: { id } });
        if (!appointment) throw new AppError('Appointment not found', 404);

        if (role !== 'ADMIN' && appointment.patientId !== userId) {
            throw new AppError('Appointment not found', 404);
        }

        if (appointment.status === 'CANCELLED') throw new AppError('Appointment already cancelled', 409);
        if (appointment.status === 'COMPLETED') throw new AppError('Cannot cancel completed appointment', 409);

        return prisma.appointment.update({
            where: { id },
            data: { status: 'CANCELLED' },
        });
    },

    confirm: async (id: string, userId: string, role: string) => {
        const appointment = await prisma.appointment.findUnique({ where: { id } });
        if (!appointment) throw new AppError('Appointment not found', 404);

        if (role === 'DOCTOR') {
            const doctorProfile = await prisma.doctorProfile.findUnique({ where: { userId } });
            if (!doctorProfile || appointment.doctorProfileId !== doctorProfile.id) {
                throw new AppError('Appointment not found', 404);
            }
        }

        if (appointment.status !== 'PENDING') throw new AppError('Only pending appointments can be confirmed', 409);

        return prisma.appointment.update({
            where: { id },
            data: { status: 'CONFIRMED' },
        });
    },
};