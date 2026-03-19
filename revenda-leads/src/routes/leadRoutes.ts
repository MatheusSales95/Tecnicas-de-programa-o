import { Router } from 'express';
import { LeadController } from '../controllers/LeadController';

const router = Router();
const leadController = new LeadController();

router.post('/leads', (req, res) => leadController.create(req, res));

router.get('/leads', (req, res) => leadController.list(req, res));

router.put('/leads/:id/evoluir', (req, res) => leadController.update(req, res));

router.get('/leads/:id', (req, res) => leadController.show(req, res));

export default router;