import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticate } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { validate } from '../middleware/validateMiddleware';
import { updateUserSchema } from '../schemas/appointmentSchema';

const router = Router();

router.get('/me', authenticate, userController.getMe);
router.put('/me', authenticate, validate(updateUserSchema), userController.updateMe);
router.get('/', authenticate, requireRole('ADMIN'), userController.getAll);
router.get('/:id', authenticate, requireRole('ADMIN'), userController.getById);

export default router;