import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models';

const { User } = db;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// ─── Register ─────────────────────────────────────────────────────────────────
const registerUser = async ({ email, password, firstName, lastName }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return { EC: 1, EM: 'Email is already in use', DT: '' };
  }

  const hashedPwd = await hashPassword(password);

  const newUser = await User.create({
    email,
    password: hashedPwd,
    firstName,
    lastName,
    roleId: 2,
  });

  return {
    EC: 0,
    EM: 'User registered successfully',
    DT: {
      id:        newUser.id,
      email:     newUser.email,
      firstName: newUser.firstName,
      lastName:  newUser.lastName,
    },
  };
};

// ─── Login ────────────────────────────────────────────────────────────────────
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    return { EC: 1, EM: 'Invalid email or password', DT: '' };
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return { EC: 1, EM: 'Invalid email or password', DT: '' };
  }

  const payload = { id: user.id, email: user.email, roleId: user.roleId };
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  return {
    EC: 0,
    EM: 'Login successful',
    DT: {
      accessToken,
      user: {
        id:        user.id,
        email:     user.email,
        firstName: user.firstName,
        lastName:  user.lastName,
        roleId:    user.roleId,
      },
    },
  };
};

export { registerUser, loginUser };
