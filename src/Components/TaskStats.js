import React from 'react';
import { Bar } from 'react-chartjs-2';

const TaskStats = ({ tasks }) => {
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const pendingTasks = tasks.filter(task => task.status === 'pending').length;
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress').length;

  const data = {
    labels: ['Pending', 'In Progress', 'Completed'],
    datasets: [
      {
        label: 'Tasks',
        data: [pendingTasks, inProgressTasks, completedTasks],
        backgroundColor: ['#f39c12', '#3498db', '#2ecc71'],
      },
    ],
  };

  return (
    <div className="mb-3">
      <h5>Task Statistics</h5>
      <Bar data={data} />
    </div>
  );
};

export default TaskStats;
