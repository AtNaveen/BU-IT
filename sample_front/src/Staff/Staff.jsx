import { useEffect, useState } from "react";
import axios from 'axios';

const Staff = () => {
  const[title,setTitle]=useState('');
  const[desc,setDesc]=useState('');
  const[deadline,setDeadline]=useState('');
  const[news,setNews]=useState('');
  const [assignment,setAssignment]=useState([]);
  const [announcement,setAnnouncement]=useState([]);

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissions, setSubmissions] = useState([]);

  

  const fetchAssignment =async()=>{
    try {const res = await axios.get('http://localhost:8080/api/all',{
       withCredentials:true
    });
    console.log("Assignment response:", res.data);
    setAssignment(res.data.assignments || [])
  }catch(err){
   console.log("Error Fetching the Assignment...")
  }}

const fetchAnnouncement = async() =>{
  try {const res = await axios.get('http://localhost:8080/api/announcement/all',{
       withCredentials:true
    });
    console.log("Announcement response:", res.data); 
    setAnnouncement(res.data.announcements || [])
  }catch(err){
   console.log("Error Fetching the Announcement...")
  }
}

   const HandleSubmitAssign = async(e) => {
    e.preventDefault();
  try{
     const res = await axios.post("http://localhost:8080/api/create_Assignment",{
        title, desc, deadline 
      },{withCredentials:true});
     setTitle('');
     setDesc('');
     setDeadline('');
     fetchAssignment()

  }catch(err){
    console.log("Error posting the Assignment...")
  }

  }
  const HandleSubmitAnnounce = async(e) => {
    e.preventDefault();
  try{
     const res = await axios.post("http://localhost:8080/api/create_Announcement",
      {news},
      {withCredentials:true}
     );
     setNews('');
     fetchAnnouncement()
  }catch(err){
    console.log("Error posting the Assignment...")
  }
};
  const HandleDeleteAssignment = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/delete/${id}`, {
        withCredentials: true,
      });
      fetchAssignment();
    } catch (err) {
      alert("Failed to delete assignment");
    }
  };

  const HandleDeleteAnnouncement = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/announcement/delete/${id}`, {
        withCredentials: true,
      });
      fetchAnnouncement();
    } catch (err) {
      alert("Failed to delete announcement");
    }
  };

  
 const handleDownloadAll = (assignmentId) => {
  window.open(`http://localhost:8080/api/downloadAll/${assignmentId}`, '_blank');
};

  const HandleViewSubmissions = async (id) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/views/${id}`, {
        withCredentials: true,
      });
      setSelectedAssignment(id);
      setSubmissions(res.data);
    } catch (err) {
      alert("Failed to fetch submissions");
    }
  };

  
  useEffect(()=>{
    fetchAssignment();
    fetchAnnouncement();
  },[]);

  return (
    <>
    <div>
        <h1 className='text-center my-5 text-5xl text-blue-700'>Staff Dashboard</h1>
    </div>
     <h2 className="text-center my-5 text-xl text-blue-700">Create Assignment</h2>

    <div className="flex justify-center items-center">


        <form onSubmit={HandleSubmitAssign} className="border-4 border-gray-200 rounded-3xl px-10 py-10 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]">


           <label htmlFor="title" className="text-xl text-red-600">Title  </label>
          
           <input type="text"
             name="title"  id="title"
             placeholder="Enter a title of Assignment"
             required
             value={title}
             onChange={(e)=>{setTitle(e.target.value)}}
             className="mx-24 my-2 border-2 border-blue-600 rounded-3xl px-3 py-3 w-64 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]"
             /><br />

             <label htmlFor="desc" className="text-xl text-red-600"> Description </label>
           <input type="text"
             name="desc"  id="desc"
             value={desc}
             placeholder="Enter a  Description"
             className="mx-9 my-2 border-2 border-blue-600 rounded-3xl px-3 py-3 w-64 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]"
             required
              onChange={(e)=>{setDesc(e.target.value)}}
             /><br />

            <label htmlFor="cal" className="text-xl text-red-600">Deadline </label>
           <input type="date"
             name="cal"  id="cal"
             required
             value={deadline}
              onChange={(e)=>{setDeadline(e.target.value)}}
             className="mx-14 my-2 border-2 border-blue-600 rounded-3xl px-3 py-3 w-64 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]"
             /><br />
             <button type="submit" className='bg-blue-400 text-xl text-white px-5 py-2 rounded-xl hover:bg-amber-300 hover:text-red-500 my-5 mx-64 '>POST</button>
        </form>
    </div>

<h2 className='text-center my-5 text-xl text-yellow-600'>Create Announcement</h2>

    <div className=" flex justify-center items-center">
        
        <form onSubmit={HandleSubmitAnnounce} className="border-4 border-gray-200 rounded-3xl px-10 py-10 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]">

           <label htmlFor="news" className="text-xl text-red-600">Title  </label>
           <input type="text"
             name="news"  id="news"
             value={news}
             placeholder="Enter an Announcement"
             required
             onChange={(e)=>{setNews(e.target.value)}}
              className="mx-24 my-2 border-2 border-blue-600 rounded-3xl px-3 py-3 w-64 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]"
             /><br />

             <button type="submit" className='bg-blue-400 text-xl text-white px-5 py-2 rounded-xl hover:bg-amber-300 hover:text-red-500 my-5 mx-64 '>POST</button>
        </form>
    </div >

<h2 className='text-center my-5 text-2xl text-yellow-600'>Posted Assignments</h2>
<div className="my-5 flex justify-center items-center w-1/2 border-4 border-gray-200 rounded-3xl mx-auto px-10 py-10 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]">
    <ul className='flex flex-col justify-center items-center'>
      {assignment.map((item)=>(
        <li key={item._id} className='my-5' >
       <strong>{item.title}</strong> - {item.desc} <br />
         Deadline: {new Date(item.deadline).toLocaleDateString()}<br />
        <button className='bg-blue-400 text-xl text-white mx-5 my-2 px-2 py-1 rounded-xl hover:bg-amber-300 hover:text-red-500' onClick={()=>{HandleDeleteAssignment(item._id)}}>Delete</button>
        <button className='bg-blue-400 text-xl text-white mx-5 my-2 px-2 py-1 rounded-xl hover:bg-amber-300 hover:text-red-500' onClick={()=>{HandleViewSubmissions(item._id)}}>view submissions</button>
        </li>
      ))}
    </ul>
    </div>

    <h2 className='text-center my-5 text-2xl text-yellow-600'>Posted Announcements</h2>
 <div  className="my-5 flex justify-center items-center w-1/2 border-4 border-gray-200 rounded-3xl mx-auto px-10 py-10 transition-all duration-700 ease-in-out hover:shadow-[10px_0_30px_5px_rgba(202,138,4,0.6)]">
  <ul className='flex flex-col'>
    {announcement.map((item)=>(
      <li key={item._id} >
       <strong>{item.title}</strong><br />
       {item.news}
        <button className='bg-blue-400 text-xl text-white mx-5 my-2 px-2 py-1 rounded-xl hover:bg-amber-300 hover:text-red-500' onClick={()=>{HandleDeleteAnnouncement(item._id)}}>Delete</button>

      </li>
    ))}
  </ul>
</div>
<div>
   {selectedAssignment && (
        <div>
          <button onClick={() => handleDownloadAll(selectedAssignment)}>
            📦 Download All Submissions
          </button>
          <h3>Submissions for Assignment ID: {selectedAssignment}</h3>
          {submissions.length === 0 ? (
            <p>No submissions yet.</p>
          ) : (
            <ul>
              {submissions.map((submission) => (
                <li key={submission._id}>
                  {submission.Student?.email}<br />
                  {new Date(submission.SubmitedAt).toLocaleString()}<br />
                  <a
                    href={`http://localhost:8080/${submission.FileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    download>
                    Download File
                  </a>
                  <hr />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
     </div>
    </>
  )
}
export default Staff;