// Settings.js
import React, { useState } from 'react';
import { Form, Card, Button } from 'react-bootstrap';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);

  const handleThemeToggle = () => setDarkMode(!darkMode);
  // Additional setting options can be added here

  return (
    <Card className="p-3">
      <h3>User Settings</h3>
      <Form>
        <Form.Check 
          type="switch"
          label="Dark Mode"
          checked={darkMode}
          onChange={handleThemeToggle}
        />
        <Button variant="primary" className="mt-3">Save Changes</Button>
      </Form>
    </Card>
  );
};

export default Settings;
