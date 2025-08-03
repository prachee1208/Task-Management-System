import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { ToastContainer } from "react-toastify";
import LoginPage from "./Components/LoginPage";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import TaskFilter from "./Components/TaskFilter";
import TaskStats from "./Components/TaskStats";
import "./App.css";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";
import ProjectTask from "./Components/Projects";
import Notification from "./Components/Notification";
import HelpSupport from "./Components/HelpSupport";
import Settings from "./Components/Settings";
import FileManagement from "./FileManagement";
import Team from "./Components/Team";
import Lists from "./Components/Lists";
import Trash from "./Components/Trash";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { setIsLoggedIn } from "./redux/slices/authSlice";
import ManageAccount from "./Components/ManageAccount";
import Profile from "./Components/Profile";
import Sprints from "./Components/Sprints";
import Projects from "./Components/Projects";

const App = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isLoggedIn);

  const handleLogin = () => {
    dispatch(setIsLoggedIn(true));
  };

  return (
    <Router>
      <ToastContainer />
      {isAuthenticated ? (
        <>
          <div className="bg-header">
            <Header />
          </div>
          <div className="asd">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-2  px-0 ss">
                <div className="bg-sidebar">
                  <Sidebar />
                </div>
              </div>
              <div className="col-lg-10 ">
                <div className="child-section">
                  <Routes>
                    <Route exact path="/" element={<Dashboard />} />
                    <Route path="/add-task" element={<TaskForm />} />
                    <Route path="/sprint" element={<Sprints />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/notify" element={<Notification />} />
                    <Route path="/support" element={<HelpSupport />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/list" element={<Lists />} />
                    <Route path="/trash" element={<Trash />} />
                    <Route path="/manageaccount" element={<ManageAccount />} />
                    <Route path="/profile" element={<Profile />} />

                  </Routes>
                </div>
              </div>
            </div>
          </div>
          </div>
         
        </>
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </Router>
  );
};

export default App;
