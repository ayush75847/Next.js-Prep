"use client";
import { useState } from "react";

export default function DashboardPage() {
  const [name, setName] = useState("");

  return (
    <>
      <h1>Dashboard Details</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="bg-white text-black border border-gray-300"
      />
      <h3>Hello, {name}!</h3>
    </>
  );
}
