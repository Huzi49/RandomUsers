import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Practice from './Practice';
import RandomUsers from './RandomUsers';
import UserList from './UserList';
import Users from './Users';

// Pages
import Home from './Home';

import './App.css';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4">
        <Routes>
          {/* ✅ Default page = Home */}
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
         <Route path="/practice" element={<Practice />} />
      
          {/* <Route path="/users" element={<RandomUsers />} /> */}
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
