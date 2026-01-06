import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch(
          "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=8"
        );
        const json = await res.json();
        if (json.data?.data) {
          setUsers(json.data.data);
        }
      } catch (err) {
        console.error("Error fetching preview users:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-lg">
        <h1 className="text-5xl font-extrabold mb-6">Random User Generator</h1>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Browse random user profiles with ease — complete with photos, details, and smooth navigation.
        </p>
        <Link
          to="/users"
          className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-full shadow-md hover:bg-gray-200 transition"
        >
          View All Users
        </Link>
      </section>

      {/* User Preview Section */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
          👥 Meet Some Random Users
        </h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading preview...</p>
        ) : (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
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
        )}

        {/* See More Link */}
        <div className="flex justify-center mt-10">
          <Link
            to="/users"
            className="px-6 py-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full font-semibold shadow hover:scale-105 transition"
          >
            See More Users →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
