import React, { useEffect, useState } from "react";

export default function RandomUsers() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=8`
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const json = await res.json();

        if (json.data?.data) {
          setUsers(json.data.data);
          setTotalPages(json.data.totalPages);
        } else {
          throw new Error("Unexpected API response structure");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, [page]);

  if (loading) {
    return (
      <p className="text-center text-gray-500 py-6 animate-pulse">
        Loading users...
      </p>
    );
  }

  if (error) {
    return <p className="text-center text-red-500 py-6">Error: {error}</p>;
  }

  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
        Random Users
      </h1>

      {/* User Cards */}
      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {users.map((user, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 
                       rounded-2xl shadow-md p-6 
                       hover:shadow-xl hover:scale-[1.02] transition"
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={user.picture?.large || "https://via.placeholder.com/150"}
                alt={`${user.name.first} ${user.name.last}`}
                className="w-24 h-24 rounded-full mb-4 object-cover ring-4 ring-purple-200"
              />
              <h2 className="text-lg font-semibold text-gray-800">
                {user.name.title} {user.name.first} {user.name.last}
              </h2>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500 capitalize">
                Gender: {user.gender}
              </p>
              {user.dob && (
                <p className="text-sm text-gray-500">
                  Age: {user.dob.age} (
                  {new Date(user.dob.date).toLocaleDateString()})
                </p>
              )}
              <p className="text-sm text-gray-500">
                {user.location.city}, {user.location.state},{" "}
                {user.location.country}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {user.location.street.number} {user.location.street.name}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white font-semibold disabled:opacity-50"
        >
          Previous
        </button>
        <span className="font-semibold text-gray-700">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white font-semibold disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
