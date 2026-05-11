import { useAuth } from './context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button, Typography, Space } from 'antd';

const { Title, Text } = Typography;

function App() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        {isAuthenticated ? (
          <>
            <Title level={2}>👋 Hello, {user?.firstName}!</Title>
            <Text type="secondary">You are logged in as <strong>{user?.email}</strong></Text>
            <br /><br />
            <Button danger onClick={() => { logout(); navigate('/login'); }}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Title level={2}>🚀 FullStack MySQL App</Title>
            <Text type="secondary">Express.js + Sequelize + React</Text>
            <br /><br />
            <Space>
              <Button type="primary" onClick={() => navigate('/login')}>Sign In</Button>
              <Button onClick={() => navigate('/register')}>Register</Button>
            </Space>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f0f2f5',
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    padding: '48px 56px',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
  },
};

export default App;
