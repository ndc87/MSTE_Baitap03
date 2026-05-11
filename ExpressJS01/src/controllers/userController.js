import { registerUser, loginUser } from '../services/userService';

// POST /api/v1/user/register
const handleRegister = async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({
        EC: 1,
        EM: 'All fields (email, password, firstName, lastName) are required',
        DT: '',
      });
    }

    const result = await registerUser({ email, password, firstName, lastName });
    return res.status(result.EC === 0 ? 201 : 400).json(result);
  } catch (error) {
    console.error('[handleRegister] Error:', error);
    return res.status(500).json({ EC: -1, EM: 'Internal server error', DT: '' });
  }
};

// POST /api/v1/user/login
const handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        EC: 1,
        EM: 'Email and password are required',
        DT: '',
      });
    }

    const result = await loginUser({ email, password });
    return res.status(result.EC === 0 ? 200 : 401).json(result);
  } catch (error) {
    console.error('[handleLogin] Error:', error);
    return res.status(500).json({ EC: -1, EM: 'Internal server error', DT: '' });
  }
};

export { handleRegister, handleLogin };
