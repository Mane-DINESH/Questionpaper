import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Login from "./login";
import HomePage from "./HomePage";
import SecureQuestionPaper from "./SecureQuestionPaper";
function Rout() {
  
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">Shree Genius IT Hub</div>
        <ul className="nav-links">
          <li>
            <NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>
              Login
            </NavLink>
          </li>

        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<Login />} />
 <Route path="/questionpaper" element={<SecureQuestionPaper />} />
        {/* <Route path="/addquestion" element={<AddQuestion />} />
        <Route path="/admindashboard" element={<AdminDashboard />} /> */}
      </Routes>

      {/* Navbar CSS */}
      <style>{`
        .navbar {
             display: flex;
    align-items: center;
    background: linear-gradient(90deg, #ffbaba, #66c1ff);
    padding: 10px 30px;
    color: #fff;
    position: sticky;
    top: 0;
    z-index: 100;
    // width: 96%;
    justify-content: space-between;
    // justify-self: center;
    top: 10px;
    //  border-top-left-radius:10vh ;
    //  border-bottom-right-radius:10vh;
        }

        .nav-logo {
          font-size: 20px;
          font-weight: bold;
        }

        .nav-links {
          display: flex;
          gap: 20px;
          list-style: none;
        }

        .nav-links li a {
          color: #fff;
          text-decoration: none;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 6px;
          transition: 0.3s;
        }

        .nav-links li a:hover {
          background-color: rgba(255,255,255,0.2);
        }

        .nav-links li a.active {
          background-color: #fff;
          color: #1a73e8;
          font-weight: bold;
        }

        @media (max-width: 768px) {
          .navbar {
            flex-direction: column;
            align-items: flex-start;
          }

          .nav-links {
            flex-direction: column;
            gap: 10px;
            margin-top: 10px;
            width: 100%;
          }

          .nav-links li a {
            width: 100%;
            text-align: left;
          }
        }
      `}</style>
    </BrowserRouter>
  );
}

export default Rout;


