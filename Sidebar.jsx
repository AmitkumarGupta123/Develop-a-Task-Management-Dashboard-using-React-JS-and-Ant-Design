import React from "react";
import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  CheckSquareOutlined,
  UserOutlined
} from "@ant-design/icons";

import { Link, useLocation } from "react-router-dom";

const { Sider } = Layout;

function Sidebar({ darkMode }) {

  const location = useLocation();

  return (
    <Sider theme={darkMode ? "dark" : "light"}>

      {/* Logo / Title */}
      <div
        style={{
          color: darkMode ? "white" : "black",
          padding: 16,
          fontSize: 18,
          fontWeight: "bold"
        }}
      >
        Task App
      </div>

      {/* Menu */}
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
  );
}

export default Sidebar;