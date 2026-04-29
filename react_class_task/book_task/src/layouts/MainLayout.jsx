import { Outlet, Link } from "react-router-dom";
import React from "react";
import Light from "../assets/icons8-light-mode-78.png";
import Dark from "../assets/image (14).png";
import { useContext } from "react";
import { ThemeContent } from "../context/ThemeContext";

function MainLayout() {

  const { theme, setTheme } = useContext(ThemeContent);
  const handleClick = () => setTheme((prev) => !prev)

  const navBarStyle = {
    backgroundColor: theme === false ? "wheat" : "black",
    color: theme === false ? "maroon" : "white"
  }

  return (
    <div style={navBarStyle}>
      <header style={navBarStyle}>
        <ul>
          <li>
            <Link to="/books" style={{ color: theme === false ? "maroon" : "white" }}>Books</Link>
          </li>
          <li>
            <Link to="/create" style={{ color: theme === false ? "maroon" : "white" }}>Create New</Link>
          </li>
          <li>
            <button className="theme-icon" onClick={handleClick}>
              {/* Show Dark icon when in light mode, Light icon when in dark mode */}
              <img src={theme === false ? Dark : Light} className="images" />
            </button>
          </li>
        </ul>
      </header>
      <div className="outlet">
        <Outlet />
      </div>
    </div>
  );
}
export default MainLayout;