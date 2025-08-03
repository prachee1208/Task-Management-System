// // Calendar.js
// import React, { useState } from 'react';
// import Calendar from 'react-calendar';
// import 'react-calendar/dist/Calendar.css';
// import { Card } from 'react-bootstrap';

// const TaskCalendar = () => {
//   const [date, setDate] = useState(new Date());

//   const handleDateChange = (newDate) => {
//     setDate(newDate);
//     // Fetch tasks/events for selected date if needed
//   };

//   return (
//     <Card className="p-3">
//       <h3>Task Calendar</h3>
//       <Calendar onChange={handleDateChange} value={date} />
//       <div className="mt-3">
//         {/* Display tasks/events for selected date here */}
//         <p>Tasks scheduled for {date.toDateString()}</p>
//       </div>
//     </Card>
//   );
// };

// export default TaskCalendar;
