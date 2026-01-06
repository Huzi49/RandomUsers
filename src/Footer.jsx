import React from "react";
import { Facebook, Twitter, Instagram, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white mt-10">
      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">
        {/* Logo / Brand */}
        <h1 className="text-xl font-extrabold tracking-wide mb-4 md:mb-0">
          MyReactApp
        </h1>

        {/* Social Links */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="#" className="hover:text-gray-200 transition">
            <Facebook size={22} />
          </a>
          <a href="#" className="hover:text-gray-200 transition">
            <Twitter size={22} />
          </a>
          <a href="#" className="hover:text-gray-200 transition">
            <Instagram size={22} />
          </a>
          <a href="#" className="hover:text-gray-200 transition">
            <Github size={22} />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-200">
          &copy; {new Date().getFullYear()} MyReactApp. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
