import React from 'react';
import { ButtonGroup, Button } from 'react-bootstrap';

const TaskFilter = ({ setFilter }) => {
  return (
    <ButtonGroup className="mb-3">
      <Button onClick={() => setFilter('all')}>All</Button>
      <Button onClick={() => setFilter('pending')}>Pending</Button>
      <Button onClick={() => setFilter('in-progress')}>In Progress</Button>
      <Button onClick={() => setFilter('completed')}>Completed</Button>
    </ButtonGroup>
  );
};

export default TaskFilter;
