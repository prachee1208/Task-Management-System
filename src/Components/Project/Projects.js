import React from "react";
import Button from "react-bootstrap/Button";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Projects = ({ role }) => {
  const navigate = useNavigate();
  const projects = useSelector((state) => state.project.projects);

  return (
    <div className="table-card">
    <div className="px-3">
      <h5 className="table-title">Overview</h5>
    </div>
    <div className="table-responsive">
      <table className="table table-hover table-nowrap awe mb-0">
        <thead className="table-bg">
          <tr>
            <th>S.No</th>
            <th>Project Name</th>
            <th>Type</th>
            <th>Lead</th>
            <th>Category</th>
            {role === "admin" && <th className="text-end">Action</th>}
          </tr>
        </thead>
      </table>
      <div className="table-body-scroll">
        <table className="table table-hover table-nowrap awe">
          <tbody>
            {projects?.length ? (
              projects?.map((project, index) => (
                <tr key={project.id}>
                  <td>{index + 1}</td>
                  <td>{project.name}</td>
                  <td>{project.type}</td>
                  <td>{project.lead}</td>
                  <td>{project.category}</td>
                  {role === "admin" && (
                    <td className="text-end">
                      <Button
                        variant="sm"
                        onClick={() => navigate("/sprint", { state: project })}
                        className="btn bg-info btn-sm text-white"
                      >
                        View
                      </Button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No Record Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  
  );
};

export default Projects;
