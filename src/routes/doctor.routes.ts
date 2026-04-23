import { Router } from 'express';
import { doctorController } from '../controllers/doctorController';
import { authenticate } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/roleMiddleware';
import { validate } from '../middleware/validateMiddleware';
import { createDoctorSchema, updateDoctorSchema } from '../schemas/doctorSchema';

const router = Router();

router.get('/', doctorController.getAll);
router.get('/:id', doctorController.getById);
router.post('/', authenticate, requireRole('ADMIN'), validate(createDoctorSchema), doctorController.create);
router.put('/:id', authenticate, requireRole('ADMIN'), validate(updateDoctorSchema), doctorController.update);
router.delete('/:id', authenticate, requireRole('ADMIN'), doctorController.delete);

export default router;