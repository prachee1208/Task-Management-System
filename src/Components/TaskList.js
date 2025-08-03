import React from 'react';
import { ListGroup, Button } from 'react-bootstrap';

const TaskList = ({ tasks, deleteTask, setEditingTask }) => {
  return (
    <ListGroup>
      {tasks?.map((task) => (
        <ListGroup.Item key={task.id} className="d-flex justify-content-between align-items-center">
          <div>
            <h5>{task.title}</h5>
            <p className="mb-0"><strong>Status:</strong> {task.status}</p>
          </div>
          <div>
            <Button variant="outline-primary" className="me-2" onClick={() => setEditingTask(task)}>Edit</Button>
            <Button variant="outline-danger" onClick={() => deleteTask(task.id)}>Delete</Button>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default TaskList;
