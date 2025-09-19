import express from 'express';
import { authenticateJWT, authorizeRole } from '../middleware/auth.js';
import * as ctrl from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/appointments-heatmap', authenticateJWT, authorizeRole('admin','doctor'), ctrl.appointmentsHeatmap);
router.get('/doctor-performance', authenticateJWT, authorizeRole('admin','doctor'), ctrl.doctorPerformance);
router.get('/patient-churn', authenticateJWT, authorizeRole('admin'), ctrl.patientChurn);

export default router;
