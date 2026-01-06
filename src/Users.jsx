import React, { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch(
          "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=24"
        );
        const json = await res.json();

        if (json.data?.data) {
          setUsers(json.data.data);
        }
      } catch (err) {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p className="text-center">Loading users...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-10">
        👥 All Random Users
      </h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {users.map((user, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 
                       rounded-2xl shadow-md p-6 
                       hover:shadow-xl hover:scale-[1.02] transition"
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={user.picture?.large}
                alt={`${user.name.first} ${user.name.last}`}
                className="w-24 h-24 rounded-full mb-4 object-cover ring-4 ring-purple-200"
              />
              <h2 className="text-lg font-semibold text-gray-800">
                {user.name.first} {user.name.last}
              </h2>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500">
                {user.location.city}, {user.location.country}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
