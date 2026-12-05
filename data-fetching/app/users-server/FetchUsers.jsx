import React from 'react'

async function FetchUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  console.log(users);
  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      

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

export default FetchUsers