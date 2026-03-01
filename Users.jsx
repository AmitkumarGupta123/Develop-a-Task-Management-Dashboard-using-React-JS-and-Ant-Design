import React, { useEffect, useState } from "react";
import { Table, Card, Typography, message, Spin } from "antd";
import axios from "axios";

const { Title } = Typography;

function Users({ darkMode }) {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch Users
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      setUsers(res.data);

    } catch (error) {
      message.error("Failed to load users");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Table columns
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Company",
      dataIndex: ["company", "name"],
      key: "company",
    },
    {
      title: "City",
      dataIndex: ["address", "city"],
      key: "city",
    },
  ];

  return (
    <Card
      style={{
        background: darkMode ? "#1f1f1f" : "#ffffff",
        borderRadius: 8
      }}
    >

      <Title
        level={3}
        style={{
          color: darkMode ? "white" : "black"
        }}
      >
        Users List
      </Title>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={users}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </Spin>

    </Card>
  );
}

export default Users;