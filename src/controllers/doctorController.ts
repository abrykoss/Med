import { Request, Response, NextFunction } from 'express';
import { doctorService } from '../services/doctorService';

export const doctorController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await doctorService.getAll());
        } catch (err) {
            next(err);
        }
    },

    getById: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await doctorService.getById(req.params.id));
        } catch (err) {
            next(err);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.status(201).json(await doctorService.create(req.body));
        } catch (err) {
            next(err);
        }
    },

    update: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await doctorService.update(req.params.id, req.body));
        } catch (err) {
            next(err);
        }
    },

    delete: async (req: Request, res: Response, next: NextFunction) => {
        try {
            await doctorService.delete(req.params.id);
            res.status(204).send();
        } catch (err) {
            next(err);
        }
    },
};