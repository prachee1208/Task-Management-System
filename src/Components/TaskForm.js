import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';

const TaskForm = ({ addTask, editingTask, updateTask }) => {
  const [task, setTask] = useState({ title: '', status: 'pending' });

  useEffect(() => {
    if (editingTask) {
      setTask(editingTask);
    } else {
      setTask({ title: '', status: 'pending' });
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTask) {
      updateTask(task);
    } else {
      addTask({ ...task, id: Date.now() });
    }
    setTask({ title: '', status: 'pending' });
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <Form.Group>
        <Form.Label>Task Title</Form.Label>
        <Form.Control
          type="text"
          value={task.title}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
          required
        />
      </Form.Group>
      <Form.Group className="mt-2">
        <Form.Label>Status</Form.Label>
        <Form.Control
          as="select"
          value={task.status}
          onChange={(e) => setTask({ ...task, status: e.target.value })}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </Form.Control>
      </Form.Group>
      <Button type="submit" className="mt-3">
        {editingTask ? 'Update Task' : 'Add Task'}
      </Button>
    </Form>
  );
};

export default TaskForm;
