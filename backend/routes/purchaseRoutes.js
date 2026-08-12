import express from 'express';
import { createPurchase, getPurchases } from '../controllers/purchaseController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { authorizeRoles } from '../middlewares/rbacMiddleware.js';

const router = express.Router();
router.use(authenticateToken);

router.post('/', authorizeRoles('ADMIN', 'LOGISTICS_OFFICER'), createPurchase);
router.get('/', getPurchases);
export default router;