import { DataTypes } from 'sequelize';

/**
 * User Model Factory
 * @param {import('sequelize').Sequelize} sequelize
 */
const UserModel = (sequelize) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING(255),
        unique: true,
        allowNull: false,
        validate: { isEmail: true },
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      firstName: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 2, // 1 = admin, 2 = user
      },
    },
    {
      tableName:  'users',
      timestamps: true, // createdAt, updatedAt
    }
  );

  return User;
};

export default UserModel;
