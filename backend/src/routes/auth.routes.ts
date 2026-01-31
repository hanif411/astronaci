import { Router } from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import { login, register } from '../controllers/auth.controller';

const router = Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', 
  passport.authenticate('google', { session: false }), 
  (req, res) => {
    const user = req.user as any;
    const token = jwt.sign(
      { id: user.id, membership: user.membershipType }, 
      process.env.JWT_SECRET!, 
      { expiresIn: '1d' }
    );
    
    res.redirect(`${process.env.FRONTEND_URL}/auth-success?token=${token}`);
});

router.post('/register', register);
router.post('/login', login);

export default router;