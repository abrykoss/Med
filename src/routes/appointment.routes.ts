import { Router } from 'express';
import { appointmentController } from '../controllers/appointmentController';
import { authenticate } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { validate } from '../middleware/validateMiddleware';
import { createAppointmentSchema } from '../schemas/appointmentSchema';

const router = Router();

router.get('/', authenticate, appointmentController.getAll);
router.get('/:id', authenticate, appointmentController.getById);
router.post('/', authenticate, requireRole('PATIENT'), validate(createAppointmentSchema), appointmentController.create);
router.post('/:id/cancel', authenticate, requireRole('PATIENT', 'ADMIN'), appointmentController.cancel);
router.post('/:id/confirm', authenticate, requireRole('DOCTOR', 'ADMIN'), appointmentController.confirm);

export default router;