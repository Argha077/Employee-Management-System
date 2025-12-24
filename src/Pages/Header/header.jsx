import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav className="bg-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink
            to="/"
            className="text-white text-xl font-bold tracking-wide"
          >
            Employee Management System
          </NavLink>

          {/* Menu */}
          <div className="flex space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-1xl font-medium transition ${
                  isActive
                    ? "text-blue-400 border-b-2 border-blue-400"
                    : "text-gray-300 hover:text-white"
                }`
              }
            >
              Employees
            </NavLink>

            <NavLink
              to="/employee"
              className={({ isActive }) =>
                `text-1xl font-medium transition ${
                  isActive
                    ? "text-blue-400 border-b-2 border-blue-400"
                    : "text-gray-300 hover:text-white"
                }`
              }
            >
              Post Employees
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
