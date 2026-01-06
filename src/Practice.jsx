import React, { useState } from "react";

export default function Practice() {
  // Example: adding a counter inside Practice component
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 bg-gray-100 min-h-screen text-center">
      <h1 className="text-2xl font-bold mb-4">Practice Component</h1>
      <p className="mb-4 text-lg">Count: {count}</p>
      <div className="space-x-2">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
        <button
          className="px-4 py-2 bg-red-500 text-white rounded"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
