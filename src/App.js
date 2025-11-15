import './App.css';
import React, { useState, useRef, useEffect } from 'react';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    dob: '',
  });

  const modalRef = useRef(null);

  const handleOpen = () => setIsModalOpen(true);

  const handleClose = () => {
    setIsModalOpen(false);
    setFormData({ username: '', email: '', phone: '', dob: '' });
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  const { username, email, phone, dob } = formData;

  
  if (!username || !email || !phone || !dob) {
    if (!username) {
      alert('Please fill out the Username field.');
    } else if (!email) {
      alert('Please fill out the Email field.');
    } else if (!phone) {
      alert('Please fill out the Phone Number field.');
    } else if (!dob) {
      alert('Please fill out the Date of Birth field.');
    }
    return;
  }

  
  if (!email.includes('@')) {
    alert('Invalid email. Please check your email address.');
    return;
  }

  
  if (!/^\d{10}$/.test(phone)) {
    alert('Invalid phone number. Please enter a 10-digit phone number.');
    return;
  }

  
  const dobDate = new Date(dob);
  const today = new Date();
  if (dobDate > today) {
    alert('Invalid date of birth. Date of birth cannot be in the future');
    return;
  }

  
  handleClose();
};
  

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isModalOpen && modalRef.current && !modalRef.current.contains(e.target)) {
        handleClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isModalOpen]);

  return (
    <div>
      <h1>User Details Modal</h1>
      <button className="open-button" onClick={handleOpen}>Open Form</button>

      {isModalOpen && (
        <div className="modal">
          <div className="modal-content" ref={modalRef}>
            <form onSubmit={handleSubmit}>
              <div>
                <label>Username:</label>
                <input type="text" id="username" required value={formData.username} onChange={handleChange} />
              </div>
              <div>
                <label>Email:</label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} />
              </div>
              <div>
                <label>Phone Number:</label>
                <input type="number" id="phone" value={formData.phone} onChange={handleChange} />
              </div>
              <div>
                <label>Date of Birth:</label>
                <input type="date" id="dob" value={formData.dob} onChange={handleChange} />
              </div>
              <button type="submit" className="submit-button">Submit</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;