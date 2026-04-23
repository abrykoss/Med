import { z } from 'zod';

export const createDoctorSchema = z.object({
    userId: z.string().uuid('userId must be a valid UUID'),
    specialization: z.string().min(1, 'Specialization is required'),
    description: z.string().min(1, 'Description is required'),
    pricePerHour: z.number().positive('Price must be positive'),
});

export const updateDoctorSchema = createDoctorSchema.omit({ userId: true }).partial();