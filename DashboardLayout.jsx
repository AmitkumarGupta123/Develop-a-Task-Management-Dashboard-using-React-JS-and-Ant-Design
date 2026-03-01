import { Layout, Menu, Switch, Button } from "antd";
import {
  DashboardOutlined,
  CheckSquareOutlined,
  UserOutlined,
  LogoutOutlined
} from "@ant-design/icons";

import { Link, useLocation, useNavigate } from "react-router-dom";

const { Header, Sider, Content } = Layout;

function DashboardLayout({ children, darkMode, setDarkMode, setIsLoggedIn }) {

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Logout function
  const handleLogout = () => {

    // login state false
    setIsLoggedIn(false);

    // redirect to login page
    navigate("/login", { replace: true });

  };

  return (
    <Layout style={{ minHeight: "100vh" }}>

      {/* Sidebar */}
      <Sider theme={darkMode ? "dark" : "light"}>

        <div style={{
          color: darkMode ? "white" : "black",
          padding: 16,
          fontSize: 18,
          fontWeight: "bold"
        }}>
          Task Dashboard
        </div>

        <Menu
          theme={darkMode ? "dark" : "light"}
          mode="inline"
          selectedKeys={[location.pathname]}
          items={[
            {
              key: "/dashboard",
              icon: <DashboardOutlined />,
              label: <Link to="/dashboard">Dashboard</Link>,
            },
            {
              key: "/tasks",
              icon: <CheckSquareOutlined />,
              label: <Link to="/tasks">Tasks</Link>,
            },
            {
              key: "/users",
              icon: <UserOutlined />,
              label: <Link to="/users">Users</Link>,
            },
          ]}
        />

      </Sider>

      {/* Main */}
      <Layout>

        {/* Header */}
        <Header style={{
          background: darkMode ? "#1f1f1f" : "#ffffff",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 15,
          paddingRight: 20
        }}>

          {/* Toggle */}
          <span style={{ color: darkMode ? "white" : "black" }}>
            {darkMode ? "Dark Mode" : "Light Mode"}
          </span>

          <Switch
            checked={darkMode}
            onChange={(checked) => setDarkMode(checked)}
          />

          {/* Logout */}
          <Button
            danger
            icon={<LogoutOutlined />}
            onClick={handleLogout}
          >
            Logout
          </Button>

        </Header>

        {/* Content */}
        <Content style={{
          margin: 16,
          padding: 24,
          background: darkMode ? "#1f1f1f" : "#ffffff",
          borderRadius: 8
        }}>
          {children}
        </Content>

      </Layout>

    </Layout>
  );
}

export default DashboardLayout;