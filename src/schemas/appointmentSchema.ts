import { z } from 'zod';

export const createAppointmentSchema = z.object({
    doctorProfileId: z.string().uuid('doctorProfileId must be a valid UUID'),
    date: z.string().min(1, 'Date is required'),
    notes: z.string().optional(),
});

export const updateUserSchema = z.object({
    name: z.string().min(1, 'Name is required').optional(),
    email: z.string().email('Invalid email format').optional(),
});