import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Container, Button, Row, Col, Modal, Form } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleChevronRight, faCircleChevronUp, faList } from "@fortawesome/free-solid-svg-icons";
import { faCalendar, faCircleRight, faClock, faPlusSquare, faRectangleList, faUser, faFlag } from "@fortawesome/free-regular-svg-icons";
// Task Board Component
const TaskBoard = ({ columnName, columnId, tasks, openEditModal, openDetailsModal, openDeleteModal, openAddTaskModal }) => {
  return (
    <Droppable droppableId={columnId}>
      {(provided) => (
        <div ref={provided.innerRef} {...provided.droppableProps} className="task-column">
          <h5>{columnName}</h5>
          {tasks?.map((task, index) => (
            <Draggable key={task.id} draggableId={String(task.id)} index={index}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  className="task-card"
                  onClick={() => openDetailsModal(task)}
                >
                  <h6>{task.title}</h6>
                  <p>{task.desc}</p>
                  <div className="task-info">
                    <div className="task-priority">
                      <FontAwesomeIcon icon={faFlag} />
                      <span className={`priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                    </div>
                    <div className="task-date">
                      <FontAwesomeIcon icon={faCalendar} />
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(task);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDeleteModal(task);
                    }}
                    className="ms-2"
                  >
                    Delete
                  </Button>
                </div>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
          <Button variant="outline-primary" size="sm" className="mt-3" onClick={() => openAddTaskModal(columnId)}>
            <FontAwesomeIcon icon={faPlusSquare} /> Create
          </Button>
        </div>
      )}
    </Droppable>
  );
};

// Main Project Component
const Project = () => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [tasks, setTasks] = useState({
    todo: [
      { id: 1, title: "Review Job Descriptions", desc: "Frontend based", status: "todo", checklist: 3, total: 4, priority: "Low", dueDate: "2024-11-10" },
      { id: 2, title: "Onboarding System", desc: "Frontend based", status: "todo", checklist: 0, total: 5, priority: "Medium", dueDate: "2024-11-15" },
    ],
    inProgress: [
      { id: 3, title: "Update Handbook", desc: "Frontend based", status: "inProgress", checklist: 2, total: 5, priority: "High", dueDate: "2024-11-20" },
    ],
    needReview: [
      { id: 4, title: "Update Records", desc: "Frontend based", status: "needReview", checklist: 4, total: 4, priority: "Medium", dueDate: "2024-11-12" },
    ],
    Complete: [
      { id: 5, title: "Prepare Review", desc: "Frontend based", status: "Complete", checklist: 9, total: 9, priority: "Low", dueDate: "2024-11-05" },
    ],
  });

  const [selectedTask, setSelectedTask] = useState(null);
  const [newTask, setNewTask] = useState({ title: "", desc: "", status: "", priority: "", dueDate: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedTask((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleNewTaskChange = (e) => {
    const { name, value } = e.target;
    setNewTask((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  };

  const openDetailsModal = (task) => {
    setSelectedTask(task);
    setShowDetailsModal(true);
  };

  const openDeleteModal = (task) => {
    setSelectedTask(task);
    setShowDeleteModal(true);
  };

  const openAddTaskModal = (status) => {
    setNewTask({ title: "", desc: "", status, priority: "Low", dueDate: "" });
    setShowAddTaskModal(true);
  };

  const saveTask = () => {
    const { id, status } = selectedTask;
    setTasks((prevState) => ({
      ...prevState,
      [status]: prevState[status]?.map((task) => (task.id === id ? selectedTask : task)),
    }));
    setShowEditModal(false);
  };

  const deleteTask = () => {
    const { id, status } = selectedTask;
    setTasks((prevState) => ({
      ...prevState,
      [status]: prevState[status].filter((task) => task.id !== id),
    }));
    setShowDeleteModal(false);
  };

  const addTask = () => {
    const newTaskWithId = {
      ...newTask,
      id: Date.now(), // Unique ID for the task
    };
    setTasks((prevState) => ({
      ...prevState,
      [newTask.status]: [...prevState[newTask.status], newTaskWithId],
    }));
    setShowAddTaskModal(false);
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceColumn = tasks[source.droppableId];
    const destColumn = tasks[destination.droppableId];
    const [movedTask] = sourceColumn.splice(source.index, 1);

    destColumn.splice(destination.index, 0, movedTask);

    setTasks((prevState) => ({
      ...prevState,
      [source.droppableId]: sourceColumn,
      [destination.droppableId]: destColumn,
    }));
  };

  return (
    <div className="app">
      <h4>Sprints</h4>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          <TaskBoard
            columnName="To-do"
            columnId="todo"
            tasks={tasks.todo}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
          />
          <TaskBoard
            columnName="In Progress"
            columnId="inProgress"
            tasks={tasks.inProgress}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
          />
          <TaskBoard
            columnName="Pending Task"
            columnId="needReview"
            tasks={tasks.needReview}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
          />
          <TaskBoard
            columnName="Complete"
            columnId="Complete"
            tasks={tasks.Complete}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
          />
        </div>
      </DragDropContext>
    </div>
  );
};

export default Project;
