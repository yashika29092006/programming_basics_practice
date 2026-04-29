import { Outlet, NavLink } from "react-router-dom";
import "../App.css";
import React from "react";

function MainLayout() {
  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Yashika</h2>
        
        <NavLink to="home">Home</NavLink>
        <NavLink to="apply-leave">Apply Leave</NavLink>
        <NavLink to="attendance">My Attendance</NavLink>
        <NavLink to="profile">My Profile</NavLink>
      </div>

      {/* Main Section */}
      <div className="main">
        {/* Header */}
        <div className="header">
          <h3>Welcome back, Ram</h3>
        </div>

        {/* Page Content */}
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
