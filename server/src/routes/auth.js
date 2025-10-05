import { Router } from 'express';
import bcrypt from 'bcryptjs';
import Otp from '../models/Otp.js';
import User from '../models/User.js';
import { sendOtpEmail } from '../services/mailer.js';

const router = Router();

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// POST /api/auth/signup/request-otp { email, name, password }
router.post('/signup/request-otp', async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password required' });

    const existing = await User.findOne({ email });
    if (existing && existing.isVerified) {
      return res.status(409).json({ error: 'User already exists and verified' });
    }

    const otpCode = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

    await Otp.deleteMany({ email });
    await Otp.create({ email, code: otpCode, expiresAt });

    await sendOtpEmail(email, otpCode);

    const passwordHash = await bcrypt.hash(password, 10);
    if (!existing) {
      await User.create({ email, name, passwordHash, isVerified: false });
    } else {
      existing.name = name ?? existing.name;
      existing.passwordHash = passwordHash;
      await existing.save();
    }

    return res.json({ ok: true, message: 'OTP sent to email' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/signup/verify-otp { email, code }
router.post('/signup/verify-otp', async (req, res) => {
  try {
    const { email, code } = req.body;
    if (!email || !code) return res.status(400).json({ error: 'email and code required' });

    const otp = await Otp.findOne({ email, code, consumed: false });
    if (!otp) return res.status(400).json({ error: 'Invalid code' });
    if (otp.expiresAt.getTime() < Date.now()) return res.status(400).json({ error: 'Code expired' });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.isVerified = true;
    await user.save();
    otp.consumed = true;
    await otp.save();

    return res.json({ ok: true, message: 'Email verified' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;


