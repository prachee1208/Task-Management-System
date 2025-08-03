import React, { useState, useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleChevronUp } from "@fortawesome/free-solid-svg-icons";
import {
  faCalendar,
  faCircleRight,
  faClock,
  faRectangleList,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import { useSelector } from "react-redux";
import { transformProjectsData } from "../Utils/TransformSprintData";

const Lists = () => {
  const sprintsData = useSelector((state) => state.sprints.projects);
  const sprintsList = transformProjectsData(sprintsData);

  const [statusFilter, setStatusFilter] = useState("");
  const [projectNameFilter, setProjectNameFilter] = useState("");
  const [filteredData, setFilteredData] = useState(sprintsList);

  // Extract unique options for dropdowns
  const statusOptions = [...new Set(sprintsList?.map((item) => item.status))];
  const projectNameOptions = [
    ...new Set(sprintsList?.map((item) => item.projectName)),
  ];

  // UseEffect to update filtered data
  useEffect(() => {
    const filtered = sprintsList?.filter((item) => {
      return (
        (statusFilter ? item.status === statusFilter : true) &&
        (projectNameFilter ? item.projectName === projectNameFilter : true)
      );
    });
    setFilteredData(filtered);
  }, [statusFilter, projectNameFilter, sprintsList]);

  return (
    <div>
      <div className="card-header">
        <h4 className="title">Lists</h4>
       
      </div>
      <div className="table-card ">
      <div className="d-flex justify-content-end px-3 ml-auto">
           <div className="filters mb-3">
          <span className="px-3">
            <label>
              <span > Status:</span>{" "}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="form-select"
              >
                <option value="">All</option>
                {statusOptions?.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </span>
          <label>
            <span > Project Name:</span>{" "}
            <select
              value={projectNameFilter}
              onChange={(e) => setProjectNameFilter(e.target.value)}
              className="form-select"
            >
              <option value="">All</option>
              {projectNameOptions?.map((projectName) => (
                <option key={projectName} value={projectName}>
                  {projectName}
                </option>
              ))}
            </select>
          </label>
        </div>
          </div>
        <div className="table-responsive" style={{ maxHeight: '455px', overflowY: 'auto' }}>
         
       
          <table className="table table-hover table-nowrap">
            <thead className="thead-light" style={{ position: 'sticky', top: '0', zIndex: '1' }}>
              <tr>
                <th scope="col">
                  <FontAwesomeIcon icon={faRectangleList} />
                  &nbsp; Project
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faRectangleList} />
                  &nbsp; Summary
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faCircleRight} /> &nbsp;Status
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faCircleChevronUp} /> &nbsp;Priority
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faCalendar} /> &nbsp;Created
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faClock} /> &nbsp;Created Time
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faCalendar} /> &nbsp;Due date
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faUser} /> &nbsp;Assignee
                </th>
                <th scope="col">
                  <FontAwesomeIcon icon={faUser} /> &nbsp;Reporter
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData?.map((row) => (
                <tr key={row.id}>
                  <td>{row.projectName}</td>
                  <td>{row.title}</td>
                  <td>{row.status}</td>
                  <td>{row.priority}</td>
                  <td>{row.createdAt}</td>
                  <td>{row.createdTime}</td>
                  <td>{row.dueDate}</td>
                  <td>{row.assignees}</td>
                  <td>{row.reporter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-footer border-0 py-3 px-3">
          <span className="text-muted text-sm">
            Showing {filteredData?.length} items
          </span>
        </div>
      </div>
    </div>
  );
};

export default Lists;
