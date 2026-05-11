import { useState } from 'react';
import { Form, Input, Button, Card, Typography, notification, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../util/axios.customize';

const { Title, Text } = Typography;

const LoginPage = () => {
  const [form]       = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { login }    = useAuth();
  const navigate     = useNavigate();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post('/api/v1/user/login', values);

      if (res && res.EC === 0) {
        login(res.DT.accessToken, res.DT.user);
        notification.success({
          message: 'Login Successful',
          description: `Welcome back, ${res.DT.user.firstName}!`,
        });
        navigate('/');
      } else {
        notification.error({
          message: 'Login Failed',
          description: res?.EM || 'An error occurred.',
        });
      }
    } catch (err) {
      notification.error({
        message: 'Network Error',
        description: 'Unable to reach server. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <Card style={styles.card} bordered={false}>
        <div style={styles.logoArea}>
          <div style={styles.logoIcon}>🔐</div>
          <Title level={2} style={styles.title}>Welcome Back</Title>
          <Text type="secondary">Sign in to your account</Text>
        </div>

        <Divider />

        <Form form={form} onFinish={handleSubmit} layout="vertical" size="large" requiredMark={false}>
          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Enter a valid email' },
            ]}
          >
            <Input prefix={<MailOutlined style={{ color: '#aaa' }} />} placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Password is required' }]}
          >
            <Input.Password prefix={<LockOutlined style={{ color: '#aaa' }} />} placeholder="Enter your password" />
          </Form.Item>

          <Form.Item style={{ marginTop: 8 }}>
            <Button type="primary" htmlType="submit" block loading={loading} style={styles.btn}>
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <div style={styles.footer}>
          <Text type="secondary">Don't have an account? </Text>
          <Link to="/register"><strong>Register now</strong></Link>
        </div>
      </Card>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  card: {
    width: 420,
    borderRadius: 16,
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    padding: '12px 8px',
  },
  logoArea: { textAlign: 'center', marginBottom: 8 },
  logoIcon: { fontSize: 48, marginBottom: 8 },
  title: { margin: '4px 0', fontWeight: 700 },
  btn: { height: 46, fontWeight: 600, fontSize: 15 },
  footer: { textAlign: 'center', marginTop: 16 },
};

export default LoginPage;
