"use client"

import React, { useState, useEffect } from "react";

function UsersClient() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState("");

  useEffect(() => {
    async function fetchUsers(params) {
      try {
        const data = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!data.ok) throw new Error("Failed to fetch users");
        const users = await data.json();
        setUsers(users);
      } catch (error) {
        setErrors(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  if (loading) return <h1>Loading Users...</h1>;
  if (errors) return <h1>{errors}</h1>;

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Users</h1>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            padding: "16px",
            margin: "12px 0",
            border: "1px solid #ddd",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ margin: "0 0 10px" }}>{user.name}</h3>

          <p style={{ margin: "5px 0" }}>
            <strong>Email:</strong> {user.email}
          </p>

          <p style={{ margin: "5px 0" }}>
            <strong>Phone:</strong> {user.phone}
          </p>
        </div>
      ))}
    </div>
  );
}

export default UsersClient;
