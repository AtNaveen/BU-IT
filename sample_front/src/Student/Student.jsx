import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Student = () => {

  const [user, setUser] = useState({});
  const [assignments, setAssignments] = useState([]);
  const [selectedFile, setSelectedFile] = useState({});
  const [submittedStatus, setSubmittedStatus] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [announcements, setAnnouncements] = useState([]);

const fetchUser = async () => {
  try {
    const res = await axios.get('http://localhost:8080/api/user', {
      withCredentials: true
    });
    setUser(res.data);
  } catch (err) {
    console.log("Error fetching user:", err.message);
  }
};

  const fetchAssignments = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/all', {
        withCredentials: true
      });
      setAssignments(res.data.assignments);
      res.data.assignments.forEach(async (assign) => {
        const subRes = await axios.get(`http://localhost:8080/api/mysubmission/${assign._id}`,
          { withCredentials: true }
        );
        setSubmittedStatus(prev => ({ ...prev, [assign._id]: subRes.data.submitted }));
      });
    } catch (err) {
      console.log('Error fetching assignments:', err.message);
    }
  };

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/announcement/all', {
        withCredentials: true
      });
      setAnnouncements(res.data.announcements || []);
    } catch (err) {
      console.log('Error fetching announcements:', err.message);
    }
  };

  const handleFileChange = (e, assignmentId) => {
    setSelectedFile({ ...selectedFile, [assignmentId]: e.target.files[0] });
  };

  const handleSubmit = async (assignmentId) => {
    const file = selectedFile[assignmentId];
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("file", file);

    setSubmitting(true);
    try {
      await axios.post(`http://localhost:8080/api/submit/${assignmentId}`,
        formData,
        {
          withCredentials: true,
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      );

      alert("Submitted successfully");
      setSubmittedStatus(prev => ({ ...prev, [assignmentId]: true }));
    } catch (err) {
      alert("Submission failed: " + err.response?.data?.message);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchAssignments();
    fetchAnnouncements();
  }, []);

  return (
    <div>
      <h2 className='text-center my-5 text-5xl text-yellow-600'>Student Dashboard</h2>
        <h4 className='text-center my-5 text-3xl text-yellow-600'>Welcome {user.email}</h4>
      <div className='mx-80 flex flex-col justify-center items-center bg-black-400 border border-black w-1/2 px-5'>
      <h3 className='text-center my-5 text-2xl text-yellow-600'>Announcements</h3>
      {announcements.length === 0 ? (
        <p>No announcements available.</p>
      ) : (
        <ul className='flex flex-col  '>
          {announcements.map((item) => (
            <li key={item._id} className='my-5'>
              {item.news}<br />
              📝 Posted by: {item.postedBy?.email || 'Unknown'} ({item.postedBy?.role})
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
    <div className='mx-80 flex flex-col justify-center items-center bg-black-400 border border-black w-1/2 px-5' >
      <h3 className='text-center my-5 text-2xl text-yellow-600'>Assignments</h3>
      {assignments.length === 0 && <p>No assignments available.</p>}
      <ul  className='flex flex-col justify-center items-center'>
        {assignments.map((assign) => {
          const isDeadlineOver = new Date() > new Date(assign.deadline);
          const isSubmitted = submittedStatus[assign._id];

          return (
            <li key={assign._id} className='my-5'>
              <strong>{assign.title}</strong> — Deadline:{" "}
              {new Date(assign.deadline).toLocaleDateString()} <br />

              {isSubmitted ? (
                <span style={{ color: 'green' }}>Submitted</span>
              ) : isDeadlineOver ? (
                <span style={{ color: 'red' }}>Deadline Over</span>
              ) : (
                <>
                  <input
                    type="file"
                    onChange={(e) => handleFileChange(e, assign._id)}
                    disabled={submitting}
                  />
                  <button
                    onClick={() => handleSubmit(assign._id)}
                    disabled={submitting}
                  className='bg-blue-400 text-xl text-white my-2 px-2 py-2 rounded-xl hover:bg-amber-300 hover:text-red-500'
                  >
                    Submit
                  </button>
                </>
              )}
              <hr />
            </li>
          );
        })}
      </ul>
      </div>
    </div>
  );
};

export default Student;
