import React from "react";
import { Outlet ,Link} from "react-router-dom";


function MainLayout() {
  return (
    <div>
      <header>
        <nav>
          <ul>
            <li>
              <Link to="/html">HTML</Link>
            </li>
            <li>
              <Link to="/css">CSS</Link>
            </li>
            <li>
              <Link to="/javascript">JS</Link>
            </li>
            <li>
              <Link to="/contact">CONTACT</Link>
            </li>
          </ul>
        </nav>
      </header>
      <div className="outlet">
        <Outlet />
      </div>
      <footer>Copyrights 2026 , All rights Reserved</footer>
    </div>
  );
}
export default MainLayout;
