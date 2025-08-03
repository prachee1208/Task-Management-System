import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch } from "react-redux";
import { setIsLoggedIn, setLogInUser } from "../redux/slices/authSlice";
import { useSelector } from "react-redux";
import logo from "../assets/images/logo.png";
import dashboard from "../assets/images/dashboard.png";
import project from "../assets/images/blueprint.png";
import people from "../assets/images/people.png";
import list from "../assets/images/list.png";
import manage from "../assets/images/manage.png";
import help from "../assets/images/help.png";
import logout from "../assets/images/logout.png";


import { faAddressBook, faCalendar } from "@fortawesome/free-regular-svg-icons";
import {
  faDashboard,
  faDiagramProject,
  faUserPlus,
  faCircleInfo,
  faBars,
  faList12,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

const Sidebar = () => {
  const [toggle, setToggle] = useState(true);
  const location = useLocation();

  // Helper function to determine if a link is active
  const isActive = (path) => (location.pathname === path ? "active" : "");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const handleLogout = () => {
    dispatch(setIsLoggedIn(false));
    dispatch(setLogInUser(null));
  };
  return (
    <div>
      <div className="asdd">
        <FontAwesomeIcon
          icon={faBars}
          className="openclose"
          onClick={() => setToggle(!toggle)}
        />
      </div>
      {toggle && (
        <div className={`sidenav sidenavopen`}>
          <div className="mb-2 logo-l">
            <img src={logo} alt="logo" className="logo" />
          </div>
          <Link to="/" className={isActive("/")}>
            <img src={dashboard} alt="dashboard" className="sidebar-icon" />{" "}
            Dashboard
          </Link>
          <Link to="/projects" className={isActive("/projects")}>
            <img src={project} alt="project" className="sidebar-icon" />
            Projects
          </Link>
          <Link to="/team" className={isActive("/team")}>
          <img src={people} alt="team" className="sidebar-icon" />{" "}
            Team/Collaborators
          </Link>
          <Link to="/list" className={isActive("/list")}>
          <img src={list} alt="list" className="sidebar-icon" />{" "}
            Lists
          </Link>
          <Link to="/manageaccount" className={isActive("/list")}>
          <img src={manage} alt="manage" className="sidebar-icon" />{" "}
            Manage account
          </Link>
          <Link to="/support" className={isActive("/support")}>
          <img src={help} alt="help" className="sidebar-icon" />{" "}
            Help/Support
          </Link>
          <Link to="/support" className={isActive("/support")}
            onClick={() => handleLogout()}
          >
            <img src={logout} alt="logout" className="sidebar-icon" />{" "}
            Logout
          </Link>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
