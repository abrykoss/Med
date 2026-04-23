import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/userService';

export const userController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await userService.getAll());
        } catch (err) {
            next(err);
        }
    },

    getById: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await userService.getById(req.params.id));
        } catch (err) {
            next(err);
        }
    },

    getMe: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await userService.getMe(req.user!.userId));
        } catch (err) {
            next(err);
        }
    },

    updateMe: async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.json(await userService.updateMe(req.user!.userId, req.body));
        } catch (err) {
            next(err);
        }
    },
};