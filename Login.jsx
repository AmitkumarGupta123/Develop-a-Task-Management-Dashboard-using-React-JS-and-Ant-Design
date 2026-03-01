import React, { useState } from "react";
import { Card, Button, Input, message } from "antd";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // password regex (numbers only)
  const numberRegex = /^[0-9]+$/;

  const handleLogin = () => {

    // Email validation
    if (!email) {
      message.error("Please enter email");
      return;
    }

    if (!emailRegex.test(email)) {
      message.error("Username must be a valid email");
      return;
    }

    // Password validation
    if (!password) {
      message.error("Please enter password");
      return;
    }

    if (!numberRegex.test(password)) {
      message.error("Password must contain numbers only");
      return;
    }

    // Login success
    setIsLoggedIn(true);
    navigate("/dashboard");

  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f0f2f5"
    }}>

      <Card title="Login" style={{ width: 300 }}>

        <Input
          placeholder="Enter Email"
          style={{ marginBottom: 10 }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input.Password
          placeholder="Enter numeric password"
          style={{ marginBottom: 20 }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => {
            if (!/[0-9]/.test(e.key)) {
              e.preventDefault();
            }
          }}
        />

        <Button type="primary" block onClick={handleLogin}>
          Login
        </Button>

      </Card>

    </div>
  );
}

export default Login;