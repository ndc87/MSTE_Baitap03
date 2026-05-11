import { sequelize } from '../config/database';
import UserModel from './user.model';

// ─── Initialize Models ────────────────────────────────────────────────────────
const User = UserModel(sequelize);

// ─── Associations (add here as models grow) ───────────────────────────────────
// User.hasMany(Post, { foreignKey: 'userId' });

const db = {
  sequelize,
  User,
};

export default db;
