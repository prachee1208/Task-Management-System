import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import {
  Button,
  Modal,
  Form,
  Badge,
  ListGroup,
  Row,
  Col,
} from 'react-bootstrap';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFlag,
  faCalendar,
  faPlusSquare,
  faUser,
  faPlane,
  faAngleUp,
  faAnglesUp,
} from '@fortawesome/free-solid-svg-icons';
import { useLocation } from 'react-router-dom';
import {
  addSprint,
  deleteSprint,
  updateSprint,
} from '../redux/slices/sprintsSlice';
import { useDispatch, useSelector } from 'react-redux';

const TaskBoard = ({
  columnName,
  columnId,
  tasks,
  openEditModal,
  openDetailsModal,
  openDeleteModal,
  openAddTaskModal,
  assignee,
  role,
}) => (
  <Droppable droppableId={columnId}>
    {(provided) => (
      <div
        ref={provided.innerRef}
        {...provided.droppableProps}
        className='task-column'
      >
        <h5>{columnName}</h5>
        {tasks &&
          tasks?.map((task, index) => (
            <Draggable
              key={task.id}
              draggableId={String(task.id)}
              index={index}
            >
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  {...provided.dragHandleProps}
                  className='task-card'
                  onClick={() => openDetailsModal(task)}
                >
                  <h6 className='title'>{task.title}</h6>
                  <p>{task.desc}</p>
                  <div className='d-flex justify-content-between align-items-center pb-2'>
                    <div className='d-flex align-items-center gap-3'>
                      <FontAwesomeIcon icon={faCalendar} />
                      <span>
                        {task.dueDate?.split('-')?.reverse()?.join('-') ||
                          'No due date'}
                      </span>
                    </div>
                    <div>
                      <FontAwesomeIcon
                        icon={faAnglesUp}
                        color={
                          task.priority === 'High'
                            ? 'red'
                            : task.priority === 'Medium'
                            ? 'orange'
                            : 'green'
                        }
                      />
                    </div>
                  </div>

                  <div className='d-flex justify-content-between align-items-center pb-2 mt-2'>
                    <div className='d-flex align-items-center gap-3'>
                      <FontAwesomeIcon icon={faUser} />
                      <span
                        style={{
                          width: '50%',
                          height: '50%',
                          padding: '0.5em',
                          borderRadius: '50%',
                          backgroundColor: 'blue',
                          fontWeight: 'bold',
                          textOverflow: 'ellipsis',
                          color: 'white',
                        }}
                      >
                        {assignee}
                      </span>
                    </div>
                  </div>
                  {role === 'admin' && (
                    <div className='d-flex justify-content-end align-items-center'>
                      <Button
                        variant='primary'
                        size='sm'
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditModal(task);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant='danger'
                        size='sm'
                        onClick={(e) => {
                          e.stopPropagation();
                          openDeleteModal(task);
                        }}
                        className='ms-2'
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </Draggable>
          ))}
        {provided.placeholder}
        {role === 'admin' && (
          <Button
            variant='outline-primary'
            size='sm'
            className='mt-3'
            onClick={() => openAddTaskModal(columnId)}
          >
            <FontAwesomeIcon icon={faPlusSquare} /> Create
          </Button>
        )}
      </div>
    )}
  </Droppable>
);

const Sprints = () => {
  const dispatch = useDispatch();
  const { state: projectDetails } = useLocation();
  const assignee = projectDetails?.lead?.charAt(0)?.toUpperCase();
  console.log('projectDetails', projectDetails);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  // const [tasks, setTasks] = useState({
  //   todo: [],
  //   inProgress: [],
  //   needReview: [],
  //   Complete: [],
  // });
  const [selectedTask, setSelectedTask] = useState(null);
  const [newTask, setNewTask] = useState({
    title: '',
    desc: '',
    priority: 'Low',
    dueDate: '',
    status: '',
  });
  const user = useSelector((state) => state.auth.user);
  const { role } = user;
  const sprintsData =
    useSelector(
      (state) => state.sprints.projects[projectDetails?.name]?.sprintsData
    ) || [];

  // useEffect(() => {
  //   setTasks(sprintsData);
  // }, []);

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
    setNewTask({ title: '', desc: '', priority: 'Low', dueDate: '', status });
    setShowAddTaskModal(true);
  };

  const saveTask = () => {
    const { id, status } = selectedTask;
    // setTasks((prevState) => ({
    //   ...prevState,
    //   [status]: prevState[status].map((task) =>
    //     task.id === id ? selectedTask : task
    //   ),
    // }));
    dispatch(
      updateSprint({
        projectName: projectDetails?.name,
        status: status,
        taskId: id,
        updatedTask: selectedTask,
      })
    );
    toast.success('Task updated successfully.');
    setShowEditModal(false);
  };

  const deleteTask = () => {
    const { id, status } = selectedTask;
    // setTasks((prevState) => ({
    //   ...prevState,
    //   [status]: prevState[status].filter((task) => task.id !== id),
    // }));
    dispatch(
      deleteSprint({
        projectName: projectDetails?.name,
        status: status,
        taskId: id,
      })
    );
    toast.success('Task deleted successfully.');
    setShowDeleteModal(false);
  };

  const addTask = () => {
    const newTaskWithId = {
      ...newTask,
      id: Date.now(),
      createdAt: new Date().toLocaleDateString('en-GB'), // Format: DD-MM-YYYY
      createdTime: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
      assignees: projectDetails?.lead,
      reporter: user.fullName,
    };
    // setTasks((prevState) => ({
    //   ...prevState,
    //   [newTask.status]: [...(prevState[newTask.status] || []), newTaskWithId],
    // }));
    dispatch(
      addSprint({
        projectName: projectDetails?.name,
        status: newTask.status,
        task: newTaskWithId,
      })
    );
    toast.success('Task created successfully.');
    setShowAddTaskModal(false);
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceColumn = sprintsData[source.droppableId];
    const destColumn = sprintsData[destination.droppableId];
    const [movedTask] = sourceColumn.splice(source.index, 1);

    destColumn.splice(destination.index, 0, movedTask);

    // setTasks((prevState) => ({
    //   ...prevState,
    //   [source.droppableId]: sourceColumn,
    //   [destination.droppableId]: destColumn,
    // }));
  };
  console.log('selectedTask', selectedTask);
  return (
    <div className='app'>
      <h4>Sprints</h4>
      <h5 className='title'>{projectDetails?.name}</h5>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className='board'>
          <TaskBoard
            columnName='To-do'
            columnId='todo'
            tasks={sprintsData.todo}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
            assignee={assignee}
            role={role}
          />
          <TaskBoard
            columnName='In Progress'
            columnId='inProgress'
            tasks={sprintsData.inProgress}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
            assignee={assignee}
            role={role}
          />
          <TaskBoard
            columnName='Pending Task'
            columnId='needReview'
            tasks={sprintsData.needReview}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
            assignee={assignee}
            role={role}
          />
          <TaskBoard
            columnName='Complete'
            columnId='Complete'
            tasks={sprintsData.Complete}
            openEditModal={openEditModal}
            openDetailsModal={openDetailsModal}
            openDeleteModal={openDeleteModal}
            openAddTaskModal={openAddTaskModal}
            assignee={assignee}
            role={role}
          />
        </div>
      </DragDropContext>

      {/* Add Task Modal */}
      <Modal
        show={showAddTaskModal}
        onHide={() => setShowAddTaskModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Add New Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId='newTaskTitle'>
              <Form.Label>Task Title</Form.Label>
              <Form.Control
                type='text'
                name='title'
                value={newTask.title}
                onChange={handleNewTaskChange}
              />
            </Form.Group>
            <Form.Group controlId='newTaskDesc' className='mt-3'>
              <Form.Label>Description</Form.Label>
              <Form.Control
                type='text'
                name='desc'
                value={newTask.desc}
                onChange={handleNewTaskChange}
              />
            </Form.Group>
            <Form.Group controlId='newTaskPriority' className='mt-3'>
              <Form.Label>Priority</Form.Label>
              <Form.Select
                name='priority'
                value={newTask.priority}
                onChange={handleNewTaskChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </Form.Select>
            </Form.Group>
            <Form.Group controlId='newTaskDueDate' className='mt-3'>
              <Form.Label>Due Date</Form.Label>
              <Form.Control
                type='date'
                name='dueDate'
                value={newTask.dueDate}
                onChange={handleNewTaskChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant='secondary'
            onClick={() => setShowAddTaskModal(false)}
          >
            Cancel
          </Button>
          <Button variant='primary' onClick={() => addTask()}>
            Add Task
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId='editTaskTitle'>
              <Form.Label>Task Title</Form.Label>
              <Form.Control
                type='text'
                name='title'
                value={selectedTask?.title || ''}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group controlId='editTaskDesc' className='mt-3'>
              <Form.Label>Description</Form.Label>
              <Form.Control
                type='text'
                name='desc'
                value={selectedTask?.desc || ''}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group controlId='editTaskPriority' className='mt-3'>
              <Form.Label>Priority</Form.Label>
              <Form.Select
                name='priority'
                value={selectedTask?.priority || ''}
                onChange={handleInputChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </Form.Select>
            </Form.Group>
            <Form.Group controlId='editTaskDueDate' className='mt-3'>
              <Form.Label>Due Date</Form.Label>
              <Form.Control
                type='date'
                name='dueDate'
                value={selectedTask?.dueDate || ''}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant='primary' onClick={saveTask}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Details Modal */}
      <Modal
        show={showDetailsModal}
        size='xl'
        onHide={() => setShowDetailsModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Task Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            {/* Left Column: Description and Activity */}
            <Col md={8}>
              {/* Description Section */}
              <h6>Description</h6>
              <Form.Control
                as='textarea'
                rows={3}
                placeholder='Add a description...'
                className='mb-4'
                type='text'
                name='desc'
                value={selectedTask?.desc || ''}
                onChange={handleInputChange}
              />
              {/* Activity Section */}

              <h6>Activity</h6>
              <ListGroup variant='flush' className='mb-4'>
                <ListGroup.Item>
                  <strong>Prachi Mathe</strong> changed the{' '}
                  <Badge bg='secondary'>Priority</Badge>
                  <br />
                  <span className='text-muted'>6 hours ago - Medium ➔ Low</span>
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Prachi Mathe</strong> updated the{' '}
                  <Badge bg='secondary'>Actual end</Badge>
                  <br />
                  <span className='text-muted'>
                    6 hours ago - None ➔ Nov 05, 2024, 12:00 AM
                  </span>
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Prachi Mathe</strong> updated the{' '}
                  <Badge bg='secondary'>Due date</Badge>
                  <br />
                  <span className='text-muted'>
                    7 hours ago - None ➔ Nov 05, 2024
                  </span>
                </ListGroup.Item>
              </ListGroup>
            </Col>

            {/* Right Column: Details Section */}
            <Col md={4}>
              <h6>Details</h6>
              <div className='details-section'>
                {selectedTask && (
                  <div>
                    <div className='d-flex justify-content-between align-items-center mb-2'>
                      <div>
                        <strong>Title:</strong>
                      </div>
                      <div> {selectedTask.title}</div>
                    </div>
                    <div className='d-flex justify-content-between align-items-center mb-2'>
                      <div>
                        <strong>Description:</strong>
                      </div>
                      <div> {selectedTask.desc}</div>
                    </div>

                    <div className='d-flex justify-content-between align-items-center mb-2'>
                      <div>
                        <strong>Priority:</strong>
                      </div>
                      <div> {selectedTask?.priority}</div>
                    </div>
                    <div className='d-flex justify-content-between align-items-center mb-2'>
                      <div>
                        <strong>Due date:</strong>
                      </div>
                      <div> {selectedTask.dueDate}</div>
                    </div>
                  </div>
                )}
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Assignee</span>
                  <span>
                    <FontAwesomeIcon icon={faUser} /> {projectDetails?.lead}
                  </span>
                </div>
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Reporter</span>
                  <span>{user.fullName}</span>
                </div>
                {/* <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Priority</span>
                  <span>
                    <FontAwesomeIcon icon={faAngleUp} /> Low
                  </span>
                </div>
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Labels</span>
                  <span>None</span>
                </div> */}
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Created At</span>
                  <span>
                    <Badge bg='info'>
                      {selectedTask?.createdAt?.replace(/\//g, '-')}
                    </Badge>{' '}
                    {/* <FontAwesomeIcon icon={faPlane} /> */}
                  </span>
                </div>
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Created Time</span>
                  <span>
                    <Badge bg='info'>{selectedTask?.createdTime}</Badge>{' '}
                    {/* <FontAwesomeIcon icon={faPlane} /> */}
                  </span>
                </div>
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Due date</span>
                  <span>
                    <Badge bg='danger'>
                      {selectedTask?.dueDate?.split('-')?.reverse()?.join('-')}
                    </Badge>{' '}
                    {/* <FontAwesomeIcon icon={faPlane} /> */}
                  </span>
                </div>

                {/* <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Time tracking</span>
                  <span>No time logged</span>
                </div>
                <div className='d-flex justify-content-between align-items-center mb-2'>
                  <span>Start date</span>
                  <span>Not set</span>
                </div> */}
              </div>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant='secondary'
            onClick={() => setShowDetailsModal(false)}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Task Modal */}
      <Modal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this task?</Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant='danger' onClick={deleteTask}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Sprints;
