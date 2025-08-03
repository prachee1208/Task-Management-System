// NotificationSettings.js
import React, { useState } from 'react';

const NotificationSettings = () => {
  // State for notification settings
  const [settings, setSettings] = useState({
    assignee: true,
    reporter: false,
    changes: false,
    groupInterval: 'Every 10 minutes',
    emailFormat: 'HTML'
  });

  // Handlers for form control updates
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setSettings((prevSettings) => ({
      ...prevSettings,
      [name]: checked,
    }));
  };

  const handleGroupIntervalChange = (e) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      groupInterval: e.target.value,
    }));
  };

  const handleEmailFormatChange = (e) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      emailFormat: e.target.value,
    }));
  };

  return (
    <div className="notification-settings">
      <h2>Project and Issue Notifications</h2>
      <p>Control when you receive email or in-product notifications from Jira.</p>

      <div className="section">
        <h3>Email Preferences</h3>
        <p>Tell us what kind of email updates you want to receive, and how often we should send you notifications via email.</p>
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="assignee"
              checked={settings.assignee}
              onChange={handleCheckboxChange}
            />
            You're the assignee
          </label>
          <label>
            <input
              type="checkbox"
              name="reporter"
              checked={settings.reporter}
              onChange={handleCheckboxChange}
            />
            You're the reporter
          </label>
          <label>
            <input
              type="checkbox"
              name="changes"
              checked={settings.changes}
              onChange={handleCheckboxChange}
            />
            You make changes to issues
          </label>
        </div>
      </div>

      <div className="section">
        <h3>Group Notification Emails Together</h3>
        <p>We'll group together notifications for the same issues into one email. How often do you want to receive these?</p>
        <select value={settings.groupInterval} onChange={handleGroupIntervalChange}>
          <option value="Every 10 minutes">Every 10 minutes</option>
          <option value="Every 30 minutes">Every 30 minutes</option>
          <option value="Hourly">Hourly</option>
          <option value="Daily">Daily</option>
        </select>
      </div>

      <div className="section">
        <h3>Email Format</h3>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="emailFormat"
              value="HTML"
              checked={settings.emailFormat === 'HTML'}
              onChange={handleEmailFormatChange}
            />
            HTML
          </label>
          <label>
            <input
              type="radio"
              name="emailFormat"
              value="Text"
              checked={settings.emailFormat === 'Text'}
              onChange={handleEmailFormatChange}
            />
            Text
          </label>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
