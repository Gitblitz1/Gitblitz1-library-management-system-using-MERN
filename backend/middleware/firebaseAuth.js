import admin from '../fb/config.js';
import User from '../models/User.js';

export const firebaseAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (!token) return res.status(401).json({ message: 'No token provided' });

    const decoded = await admin.auth().verifyIdToken(token, true);
    req.firebaseUser = decoded;

    // Sync with MongoDB
    let user = await User.findOne({ email: decoded.email });
    if (!user) {
      user = await User.create({
        name: decoded.name || 'User',
        email: decoded.email,
        role: 'user',
        isEmailVerified: !!decoded.email_verified
      });
    }
    req.user = { id: user._id.toString(), role: user.role, email: user.email };
    next();
  } catch (err) {
    console.error('Firebase Auth Error:', err?.message);
    return res.status(401).json({ message: 'Invalid or expired Firebase token' });
  }
};
