import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faBuilding, faSitemap, faMapMarkerAlt, faEnvelope, faCamera, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

const Profile = () => {
  const [isEditing, setIsEditing] = useState({
    jobTitle: false,
    department: false,
    organization: false,
    location: false,
    email: false,
  });

  const [jobTitle, setJobTitle] = useState('Your job title');
  const [department, setDepartment] = useState('Your department');
  const [organization, setOrganization] = useState('Your organization');
  const [location, setLocation] = useState('Indore');
  const [email, setEmail] = useState('prachi.mathe0@gmail.com');
  const [coverImage, setCoverImage] = useState(null);
  const [profileImage, setProfileImage] = useState(null);

  const handleEdit = (field) => {
    setIsEditing({ ...isEditing, [field]: true });
  };

  const handleBlur = (field) => {
    setIsEditing({ ...isEditing, [field]: false });
  };

  const handleCoverUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
  };

  const handleProfileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="profile-container">
      {/* Cover Section */}
      <div className="cover-section" style={{ backgroundImage: `url(${coverImage})` }}>
        <input
          type="file"
          accept="image/*"
          id="cover-upload"
          style={{ display: 'none' }}
          onChange={handleCoverUpload}
        />
        <label htmlFor="cover-upload" className="cover-upload-button">
          <FontAwesomeIcon icon={faCamera} /> Change Cover Photo
        </label>
      </div>

      <div className="content-section">
        {/* Left Section */}
        <div className="left-section">
          <div className="profile-image" style={{ backgroundImage: `url(${profileImage})` }}>
            {!profileImage && "PM"}
          </div>
          <input
            type="file"
            accept="image/*"
            id="profile-upload"
            style={{ display: 'none' }}
            onChange={handleProfileUpload}
          />
          <label htmlFor="profile-upload" className="profile-upload-button">
            <FontAwesomeIcon icon={faCamera} /> Change Profile Photo
          </label>
          
          <h2>Prachi Mathe</h2>
          <button className="manage-button">Manage your account</button>

          <div className="about-section">
            <h3>About</h3>

            {/* Job Title */}
            <div className="info-item">
              <FontAwesomeIcon icon={faBriefcase} />
              {isEditing.jobTitle ? (
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  onBlur={() => handleBlur('jobTitle')}
                  autoFocus
                />
              ) : (
                <p onClick={() => handleEdit('jobTitle')}>{jobTitle}</p>
              )}
            </div>

            {/* Department */}
            <div className="info-item">
              <FontAwesomeIcon icon={faBuilding} />
              {isEditing.department ? (
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  onBlur={() => handleBlur('department')}
                  autoFocus
                />
              ) : (
                <p onClick={() => handleEdit('department')}>{department}</p>
              )}
            </div>

            {/* Organization */}
            <div className="info-item">
              <FontAwesomeIcon icon={faSitemap} />
              {isEditing.organization ? (
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  onBlur={() => handleBlur('organization')}
                  autoFocus
                />
              ) : (
                <p onClick={() => handleEdit('organization')}>{organization}</p>
              )}
            </div>

            {/* Location */}
            <div className="info-item">
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              {isEditing.location ? (
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onBlur={() => handleBlur('location')}
                  autoFocus
                />
              ) : (
                <p onClick={() => handleEdit('location')}>{location}</p>
              )}
            </div>

            {/* Email */}
            <div className="info-item">
              <FontAwesomeIcon icon={faEnvelope} />
              {isEditing.email ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur('email')}
                  autoFocus
                />
              ) : (
                <p onClick={() => handleEdit('email')}>{email}</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <div className="worked-on">
            <h3>Worked on</h3>
            <p>Others will only see what they can access.</p>
            <div className="work-item">
              <FontAwesomeIcon icon={faCheckCircle} className="work-icon" />
              <div>
                <strong>ZXCXZCCZ</strong>
                <p>task management · You updated this today</p>
              </div>
            </div>
            <div className="work-item">
              <FontAwesomeIcon icon={faCheckCircle} className="work-icon" />
              <div>
                <strong>New todo</strong>
                <p>task management · You updated this today</p>
              </div>
            </div>
            <div className="work-item">
              <FontAwesomeIcon icon={faCheckCircle} className="work-icon" />
              <div>
                <strong>fdffdfdffsdsdsdsds</strong>
                <p>task management and dashboard · You created this on October 22, 2024</p>
              </div>
            </div>
            <p className="view-all">View all</p>
          </div>

          <div className="places-work">
            <h3>Places you work in</h3>
            <div className="place-item">
              <span className="jira-logo">Jira</span>
              <p>task management</p>
            </div>
            <div className="place-item">
              <span className="jira-logo">Jira</span>
              <p>task management and dashboard</p>
            </div>
          </div>

          <div className="works-with">
            <h3>Works with</h3>
            <button className="collaborators-button">Collaborators</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
