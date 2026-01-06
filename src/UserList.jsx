import React, { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]); // store fetched users
  const [loading, setLoading] = useState(true); // loading state

  useEffect(() => {
    // side effect: fetch data when component mounts
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []); // empty array: run only once

  if (loading) {
    return <p className="text-center mt-6">Loading users...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Users List</h1>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="border p-2 rounded">
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
