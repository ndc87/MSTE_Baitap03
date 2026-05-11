import express from 'express';
import { handleRegister, handleLogin } from '../controllers/userController';
import { verifyToken } from '../middleware/auth';

const router = express.Router();

// Public routes
router.post('/register', handleRegister);
router.post('/login',    handleLogin);

// Protected routes (require valid JWT)
router.get('/profile', verifyToken, (req, res) => {
  res.json({ EC: 0, EM: 'Profile retrieved', DT: req.user });
});

export default router;
