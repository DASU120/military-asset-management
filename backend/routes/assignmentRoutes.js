import express from 'express';
import { createAssignment, getAssignments, getExpenditures } from '../controllers/assignmentController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { authorizeRoles, enforceBaseScope } from '../middlewares/rbacMiddleware.js';

const router = express.Router();
router.use(authenticateToken);
router.post('/', authorizeRoles('ADMIN', 'BASE_COMMANDER'), createAssignment);
router.get('/', enforceBaseScope, getAssignments);
router.get('/expenditures', enforceBaseScope, getExpenditures);
export default router;