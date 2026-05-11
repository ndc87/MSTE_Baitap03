import { useState } from 'react';
import { Form, Input, Button, Card, Typography, notification, Divider, Row, Col } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../util/axios.customize';

const { Title, Text } = Typography;

const RegisterPage = () => {
  const [form]    = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate  = useNavigate();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // eslint-disable-next-line no-unused-vars
      const { confirmPassword, ...payload } = values;
      const res = await axiosInstance.post('/api/v1/user/register', payload);

      if (res && res.EC === 0) {
        notification.success({
          message: 'Registration Successful',
          description: 'Your account has been created. Please sign in.',
        });
        navigate('/login');
      } else {
        notification.error({
          message: 'Registration Failed',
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
          <div style={styles.logoIcon}>✨</div>
          <Title level={2} style={styles.title}>Create Account</Title>
          <Text type="secondary">Join us today — it's free!</Text>
        </div>

        <Divider />

        <Form form={form} onFinish={handleSubmit} layout="vertical" size="large" requiredMark={false}>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item name="firstName" label="First Name" rules={[{ required: true, message: 'Required' }]}>
                <Input prefix={<UserOutlined style={{ color: '#aaa' }} />} placeholder="John" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="lastName" label="Last Name" rules={[{ required: true, message: 'Required' }]}>
                <Input prefix={<UserOutlined style={{ color: '#aaa' }} />} placeholder="Doe" />
              </Form.Item>
            </Col>
          </Row>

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
            rules={[
              { required: true, message: 'Password is required' },
              { min: 6, message: 'Minimum 6 characters' },
            ]}
          >
            <Input.Password prefix={<LockOutlined style={{ color: '#aaa' }} />} placeholder="Min. 6 characters" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match!'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined style={{ color: '#aaa' }} />} placeholder="Repeat password" />
          </Form.Item>

          <Form.Item style={{ marginTop: 8 }}>
            <Button type="primary" htmlType="submit" block loading={loading} style={styles.btn}>
              Create Account
            </Button>
          </Form.Item>
        </Form>

        <div style={styles.footer}>
          <Text type="secondary">Already have an account? </Text>
          <Link to="/login"><strong>Sign in</strong></Link>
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
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
  },
  card: {
    width: 480,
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

export default RegisterPage;
