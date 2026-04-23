import { Request, Response, NextFunction } from 'express';
import { appointmentService } from '../services/appointmentService';

export const appointmentController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await appointmentService.getAll(req.user!.userId, req.user!.role));
        } catch (err) {
            next(err);
        }
    },

    getById: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await appointmentService.getById(req.params.id, req.user!.userId, req.user!.role));
        } catch (err) {
            next(err);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.status(201).json(await appointmentService.create(req.body, req.user!.userId));
        } catch (err) {
            next(err);
        }
    },

    cancel: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await appointmentService.cancel(req.params.id, req.user!.userId, req.user!.role));
        } catch (err) {
            next(err);
        }
    },

    confirm: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await appointmentService.confirm(req.params.id, req.user!.userId, req.user!.role));
        } catch (err) {
            next(err);
        }
    },
};