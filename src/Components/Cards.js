import React from "react";
import { useSelector } from "react-redux";
import { Card, CardSubtitle } from "react-bootstrap";
import { transformProjectsData } from "../Utils/TransformSprintData";
import project from "../assets/images/projectwhite.png";
import task from "../assets/images/taskwhite.png";
import user from "../assets/images/userwhite.png";
import admin from "../assets/images/adminwhite.png";
import todo from "../assets/images/todowhite.png";
import progress from "../assets/images/progresswhite.png";
import pending from "../assets/images/pendingwhite.png";
import completed from "../assets/images/completed.png";

const Cards = () => {
  const projects = useSelector((state) => state.project.projects);
  const sprintsData = useSelector((state) => state.sprints.projects);
  const sprintsList = transformProjectsData(sprintsData);
  console.log("sprintsList", sprintsList);
  return (
    <>
      <div class="container-fluid main-card">
        <div class="row">
          <div class="col-md-3 col-xl-3 pl-class">
            <div class="card order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                    <h6 class="m-b-20 card-title text-uppercase ">Projects</h6>
                    <h2 class="text-right">
                      <i class="fa fa-cart-plus f-left"></i>
                      <span>{projects?.length || "486"}</span>
                    </h2>
                  </div>
                  <div class="card-icon-bg">
                    <img src={project} alt="dashboard" className="card-img " />
                  </div>
                </div>
                <p class="m-b-0">Total Projects</p>
              </div>
            </div>
          </div>

          <div class="col-md-3 col-xl-3">
            <div class="card order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                    <h6 class="m-b-20 card-title text-uppercase">Tasks</h6>
                    <h2 class="text-right">
                      <i class="fa fa-rocket f-left"></i>
                      <span>{sprintsList?.length || "486"}</span>
                    </h2>
                  </div>
                  <div class="card-icon-bg card-col2">
                    <img src={task} alt="dashboard" className="card-img" />
                  </div>
                </div>
                <p class="m-b-0">Total Tasks</p>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-xl-3 pl-class">
            <div class="card order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                    <h6 class="m-b-20 card-title text-uppercase">User</h6>
                    <h2 class="text-right">
                      <i class="fa fa-cart-plus f-left"></i>
                      <span>{projects?.length || "486"}</span>
                    </h2>
                  </div>
                  <div class="card-icon-bg card-col3">
                    <img src={user} alt="dashboard" className="card-img" />
                  </div>
                </div>
                <p class="m-b-0">Total Users</p>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-xl-3 pl-class">
            <div class="card order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                    <h6 class="m-b-20 card-title text-uppercase">Admin</h6>
                    <h2 class="text-right">
                      <i class="fa fa-cart-plus f-left"></i>
                      <span>{projects?.length || "486"}</span>
                    </h2>
                  </div>
                  <div class="card-icon-bg card-col4">
                    <img src={admin} alt="dashboard" className="card-img" />
                  </div>
                </div>
                <p class="m-b-0">Total Admins</p>
              </div>
            </div>
          </div>
          <div class="col-md-3 col-xl-3 pl-class">
            <div class="card order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                    <h6 class="m-b-20 card-title text-uppercase">To Do Task</h6>
                    <h2 class="text-right">
                      <i class="fa fa-cart-plus f-left"></i>
                      <span>
                        {sprintsList?.filter((task) => task.status === "todo")
                          ?.length || "486"}
                      </span>
                    </h2>
                  </div>
                  <div class="card-icon-bg card-col5">
                    <img src={todo} alt="dashboard" className="card-img" />
                  </div>
                </div>

                <p class="m-b-0">Total To Do Task</p>
              </div>
            </div>
          </div>

          <div class="col-md-3 col-xl-3 pl-class">
            <div class="card order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                  <h6 class="m-b-20 card-title text-uppercase">In Progress</h6>
                <h2 class="text-right">
                  <i class="fa fa-rocket f-left"></i>
                  <span>
                    {sprintsList?.filter((task) => task.status === "inProgress")
                      ?.length || "486"}
                  </span>
                </h2>  
                  </div>
                  <div class="card-icon-bg card-col6">
                    <img src={progress} alt="dashboard" className="card-img" />
                  </div>
                </div>
                <p class="m-b-0">Total Progress Task</p>
              </div>
            </div>
          </div>

          <div class="col-md-3 col-xl-3">
            <div class="card  order-card">
              <div class="card-block">
                <div className="card-icons">
                  <div>
                  <h6 class="m-b-20 card-title text-uppercase">Pending Task</h6>
                <h2 class="text-right">
                  <i class="fa fa-refresh f-left"></i>
                  <span>
                    {sprintsList?.filter((task) => task.status === "needReview")
                      ?.length || "486"}
                  </span>
                </h2>
                  </div>
                  <div class="card-icon-bg card-col7">
                    <img src={pending} alt="dashboard" className="card-img" />
                  </div>
                </div>
                
                <p class="m-b-0">Total Pending Task</p>
              </div>
            </div>
          </div>

          <div class="col-md-3 col-xl-3">
            <div class="card  order-card">
              <div class="card-block">
                <div className="card-icons">
                   <div>
                   <h6 class="m-b-20 card-title text-uppercase">Complete Task</h6>
                <h2 class="text-right">
                  <i class="fa fa-credit-card f-left"></i>
                  <span>
                    {sprintsList?.filter((task) => task.status === "Complete")
                      ?.length || "486"}
                  </span>
                </h2>
                   </div>
                   <div class="card-icon-bg card-col8">
                    <img src={completed} alt="dashboard" className="card-img" />
                  </div>
                </div>
                
                <p class="m-b-0">Total Completed Task</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;
