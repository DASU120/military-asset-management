import express from 'express';
import { createTransfer, getTransfers } from '../controllers/transferController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { authorizeRoles, enforceBaseScope } from '../middlewares/rbacMiddleware.js';

const router = express.Router();
router.use(authenticateToken);
router.post('/', authorizeRoles('ADMIN', 'LOGISTICS_OFFICER'), createTransfer);
router.get('/', enforceBaseScope, getTransfers);
export default router;