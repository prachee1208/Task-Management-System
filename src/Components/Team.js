import Select from "react-select";
import { toast } from "react-toastify";
import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";

import {
  addMember,
  updateMember,
  deleteMember,
} from "../redux/slices/teamSlice";
import { teamMembersRoles } from "../Utils/SelectOptions";

const Team = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { role } = user;
  const members = useSelector((state) => state.team.members);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentMember, setCurrentMember] = useState({});

  const handleShow = (member = {}) => {
    setCurrentMember(member);
    setIsEdit(!!member.id);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setCurrentMember({});
  };

  const handleSave = () => {
    // Check if all required fields are filled
    if (
      !currentMember.fullName ||
      !currentMember.email ||
      !currentMember.role
    ) {
      toast.warn("Please fill in all required fields.");
      return;
    }

    if (isEdit) {
      toast.success("Details updated successfully.");
      dispatch(updateMember(currentMember));
    } else {
      toast.success("Member added successfully.");
      dispatch(addMember(currentMember));
    }

    handleClose();
  };

  const handleDelete = (id) => {
    dispatch(deleteMember(id));
    toast.success("Member deleted successfully.");
  };

  return (
    <>
      <div>
        <h4 className="title">Team Members</h4>
        <div className="table-card">
          <div>
            <header className="header flex justify-content-end px-3">
              {role === "admin" && (
                <button
                  className="add-user-button bg-info"
                  onClick={() => handleShow()}
                >
                  + Add New Member
                </button>
              )}
            </header>

            <div className="table-responsive mt-3" style={{ maxHeight: '480px', overflowY: 'auto' }}>
              <table className="table table-hover table-nowrap awe" >
                <thead className="table-bg" style={{ position: 'sticky', top: '0', zIndex: '1' }}>
                  <tr>
                    <th>S.No</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    {role === "admin" && <th className="text-end">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {members.length ? (
                    members?.map((member, index) => (
                      <tr key={member}>
                        <td>{index + 1}</td>
                        <td>{member.fullName}</td>
                        <td>{member.email}</td>
                        <td>{member.role}</td>
                        {role === "admin" && (
                          <td className="text-end">
                            <span className="px-2">
                              <Button
                                variant="neutral"
                                onClick={() => handleShow(member)}
                                className="btn bg-info btn-sm text-white"
                              >
                                Edit
                              </Button>
                            </span>
                            <Button
                              variant="sm"
                              className="text-white btn btn-danger"
                              onClick={() => handleDelete(member.id)}
                            >
                              Delete
                            </Button>
                          </td>
                        )}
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
                Showing {members.length} items
              </span>
            </div>
          </div>
        </div>

        {/* Modal for Add/Edit Member */}
        <Modal show={showModal} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>
              {isEdit ? "Edit Member" : "Add New Member"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="form-group mb-2">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Name"
                className="form-control"
                value={currentMember.fullName || ""}
                onChange={(e) =>
                  setCurrentMember({
                    ...currentMember,
                    fullName: e.target.value,
                  })
                }
                required
              />
            </div>
            <div className="form-group mb-2">
              <label>Email</label>
              <input
                type="email"
                placeholder="Email"
                className="form-control"
                value={currentMember.email || ""}
                onChange={(e) =>
                  setCurrentMember({ ...currentMember, email: e.target.value })
                }
                required
              />
            </div>
            <div className="form-group mb-2">
              <label>Role</label>
              <Select
                options={teamMembersRoles}
                value={teamMembersRoles.find(
                  (option) => option.value === currentMember.role
                )}
                onChange={(option) =>
                  setCurrentMember({ ...currentMember, role: option.value })
                }
                placeholder="Select Role"
                isRequired
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button className="bg-info" onClick={handleSave}>
              {isEdit ? "Update" : "Save"}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

export default Team;
