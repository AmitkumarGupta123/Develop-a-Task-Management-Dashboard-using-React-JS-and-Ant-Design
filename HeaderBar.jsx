import React from "react";
import { Layout, Button } from "antd";
import { useNavigate } from "react-router-dom";

const { Header } = Layout;

function HeaderBar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <Header
      style={{
        background: "#fff",
        display: "flex",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      <h3>Task Management Dashboard</h3>

      <Button danger onClick={logout}>
        Logout
      </Button>
    </Header>
  );
}

export default HeaderBar;