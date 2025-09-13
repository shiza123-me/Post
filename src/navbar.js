import React from 'react'
import { Link } from 'react-router-dom';
import './nav.css';
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css"
  integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7"
  crossorigin="anonymous"
/>

const Navbar = () => {
  return (
    <div>
      <nav id="nav">
        <ul id="nav-list">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/service">Services</Link>
          </li>
          <li>
            <Link to="/rejister">Rejister</Link>
            </li>
            <li>
            <Link to="/showhidetext">Show/Hide Text</Link>
            </li>
            <li>
            <Link to="/props">Props</Link>
            </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar