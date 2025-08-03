import Select from "react-select";
import { toast } from "react-toastify";
import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useSelector, useDispatch } from "react-redux";

import {
  addProject,
  updateProject,
  deleteProject,
} from "../redux/slices/projectSlice";
import { categoryOptions, projectTypes } from "../Utils/SelectOptions";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);

  const user = useSelector((state) => state.auth.user);
  const { role } = user;
  const members = useSelector((state) => state.team.members);
  const projects = useSelector((state) => state.project.projects);

  const [newProject, setNewProject] = useState({
    name: "",
    type: "",
    lead: "",
    category: "",
  });

  const handleClose = () => {
    setShow(false);
    setIsEditing(false);
    setNewProject({ name: "", type: "", lead: "", category: "" });
    setCurrentProject(null);
  };

  const handleShow = () => {
    setShow(true);
  };

  const handleAddOrEdit = () => {
    if (
      !newProject.name ||
      !newProject.type ||
      !newProject.lead ||
      !newProject.category
    ) {
      toast.warn("Please fill in all required fields.");
      return;
    }
    if (isEditing) {
      toast.success("Details updated successfully.");
      dispatch(updateProject({ ...currentProject, ...newProject }));
    } else {
      toast.success("Project added successfully.");
      dispatch(addProject({ ...newProject, id: Date.now() }));
    }
    handleClose();
  };

  const handleView = (project) => {
    navigate("/sprint", { state: project });
    // setCurrentProject(project);
    // setNewProject({
    //   name: project.name,
    //   type: project.type,
    //   lead: project.lead,
    //   category: project.category,
    // });
    // setIsEditing(true);
    // handleShow();
  };
  const handleEdit = (project) => {
    setCurrentProject(project);
    setNewProject({
      name: project.name,
      type: project.type,
      lead: project.lead,
      category: project.category,
    });
    setIsEditing(true);
    handleShow();
  };

  const handleDelete = (id) => {
    dispatch(deleteProject(id));
    toast.success("Project deleted successfully.");
  };

  const teamLeadOptions = members
    ?.filter((member) => member.role === "Team Lead")
    ?.map((member) => ({ value: member.fullName, label: member.fullName }));

  return (
    <>
      <div className="card-header">
        <h4 className="title">Projects</h4>
      </div>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {isEditing ? "Edit Project" : "Add Project"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            type="text"
            placeholder="Project Name"
            value={newProject.name}
            onChange={(e) =>
              setNewProject({ ...newProject, name: e.target.value })
            }
            className="form-control mb-2"
          />

          <Select
            placeholder="Project Type"
            options={projectTypes}
            value={projectTypes.find(
              (option) => option.value === newProject.type
            )}
            onChange={(option) =>
              setNewProject({ ...newProject, type: option.value })
            }
            className="mb-2"
          />

          <Select
            placeholder="Project Lead"
            options={teamLeadOptions}
            value={teamLeadOptions.find(
              (option) => option.value === newProject.lead
            )}
            onChange={(option) =>
              setNewProject({ ...newProject, lead: option.value })
            }
            className="mb-2"
          />

          <Select
            placeholder="Project Category"
            options={categoryOptions}
            value={categoryOptions.find(
              (option) => option.value === newProject.category
            )}
            onChange={(option) =>
              setNewProject({ ...newProject, category: option.value })
            }
            className="mb-2"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button className="bg-info" onClick={handleAddOrEdit}>
            {isEditing ? "Save Changes" : "Add Project"}
          </Button>
        </Modal.Footer>
      </Modal>

      <div className="table-card">
        <div>
          {role === "admin" && (
            <div className="d-flex justify-content-end px-3 ml-auto">
              <Button onClick={handleShow} className="add-user-button bg-info">
                Add Project
              </Button>
            </div>
          )}
        </div>
        <div className="table-responsive mt-3">
          <table className="table table-hover table-nowrap">
            <thead className="thead-light">
              <tr>
                <th>S.No</th>
                <th>Project Name</th>
                <th>Type</th>
                <th>Lead</th>
                <th>Category</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {projects?.length ? (
                projects.map((project, index) => (
                  <tr key={project.id}>
                    <td>{index + 1}</td>
                    <td>{project.name}</td>
                    <td>{project.type}</td>
                    <td>{project.lead}</td>
                    <td>{project.category}</td>
                    <td className="text-end">
                      <span>
                        <Button
                          onClick={() => handleView(project)}
                          className="btn bg-info btn-sm"
                        >
                          View
                        </Button>
                      </span>
                      {role === "admin" && (
                        <>
                          <span className="px-2">
                            <Button
                              onClick={() => handleEdit(project)}
                              className="btn bg-info btn-sm"
                            >
                              Edit
                            </Button>
                          </span>
                          <Button
                            variant="sm"
                            className="text-white btn btn-danger"
                            onClick={() => handleDelete(project.id)}
                          >
                            Delete
                          </Button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No Record Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="card-footer border-0 py-3 px-3">
          <span className="text-muted text-sm">
            Showing {projects.length} items
          </span>
        </div>
      </div>
    </>
  );
};

export default Projects;
