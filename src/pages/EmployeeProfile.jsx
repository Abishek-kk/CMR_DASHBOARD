import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const EmployeeProfile = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [myTasks, setMyTasks] = useState([]);
  
  // Daily Capacity (480 mins)
  const DAILY_CAPACITY = 480;

  const allEmployees = [
    // Branding
    { id: 'E001', name: 'Rahul Mehta', role: 'Graphic Designer' },
    { id: 'E002', name: 'Sneha Kapoor', role: 'Visual Editor' },
    { id: 'E003', name: 'Aarav Sharma', role: 'Brand Strategist' },
    { id: 'E004', name: 'Riya Patel', role: 'Copywriter' },
    { id: 'E005', name: 'Arjun Nair', role: 'Content Planner' },
    { id: 'E006', name: 'Karan Joshi', role: 'Social Media Designer' },
    { id: 'E007', name: 'Priya Das', role: 'Brand Executive' },
    { id: 'E008', name: 'Devansh Rai', role: 'Video Editor' },
    { id: 'E009', name: 'Shivangi Verma', role: 'Animator' },
    { id: 'E010', name: 'Ananya Iyer', role: 'Creative Lead' },
    // Telecaller
    { id: 'E011', name: 'Amit Verma', role: 'Telecaller' },
    { id: 'E012', name: 'Neha Gupta', role: 'Telecaller' },
    { id: 'E013', name: 'Ravi Kumar', role: 'Senior Telecaller' },
    { id: 'E014', name: 'Sonal Singh', role: 'Telecaller' },
    { id: 'E015', name: 'Karthik Raj', role: 'Lead Gen Specialist' },
    { id: 'E016', name: 'Pooja Rani', role: 'Customer Support' },
    { id: 'E017', name: 'Vijay Sethi', role: 'Telecaller' },
    { id: 'E018', name: 'Meena Kumari', role: 'Telecaller' },
    { id: 'E019', name: 'Anil Joshi', role: 'Caller' },
    { id: 'E020', name: 'Simran Kaur', role: 'Team Lead' },
    // Website
    { id: 'E021', name: 'Vikram Sinha', role: 'Frontend Developer' },
    { id: 'E022', name: 'Divya Nair', role: 'Backend Developer' },
    { id: 'E023', name: 'Ritesh Khanna', role: 'UI/UX Designer' },
    { id: 'E024', name: 'Shreya Patel', role: 'QA Engineer' },
    { id: 'E025', name: 'Manish Reddy', role: 'WordPress Developer' },
    { id: 'E026', name: 'Anjali Tiwari', role: 'Web Designer' },
    { id: 'E027', name: 'Rohit Bansal', role: 'System Admin' },
    { id: 'E028', name: 'Pari Kaur', role: 'Tester' },
    { id: 'E029', name: 'Gaurav Jain', role: 'Deployment Lead' },
    { id: 'E030', name: 'Sanya Verma', role: 'Full Stack Developer' },
    // SEO
    { id: 'E031', name: 'Rachit Bhatia', role: 'SEO Analyst' },
    { id: 'E032', name: 'Jiya Sharma', role: 'Keyword Researcher' },
    { id: 'E033', name: 'Mohit Singh', role: 'Content Optimizer' },
    { id: 'E034', name: 'Aditi Jain', role: 'Technical SEO Expert' },
    { id: 'E035', name: 'Reyansh Tiwari', role: 'SEO Strategist' },
    { id: 'E036', name: 'Meera Kapoor', role: 'SEO Writer' },
    { id: 'E037', name: 'Dev Patel', role: 'Link Builder' },
    { id: 'E038', name: 'Trisha Nair', role: 'SEO Executive' },
    { id: 'E039', name: 'Keshav Rao', role: 'Data Analyst' },
    { id: 'E040', name: 'Shivani Gupta', role: 'SEO Manager' },
    // Campaign
    { id: 'E041', name: 'Raj Malhotra', role: 'Campaign Executive' },
    { id: 'E042', name: 'Dia Menon', role: 'Ad Analyst' },
    { id: 'E043', name: 'Ritika Das', role: 'Media Buyer' },
    { id: 'E044', name: 'Aman Yadav', role: 'Campaign Designer' },
    { id: 'E045', name: 'Ankit Sharma', role: 'Ad Creator' },
    { id: 'E046', name: 'Komal Verma', role: 'Analytics Expert' },
    { id: 'E047', name: 'Tarun Chopra', role: 'Campaign Analyst' },
    { id: 'E048', name: 'Aisha Khan', role: 'Campaign Manager' },
    { id: 'E049', name: 'Deepika Rao', role: 'Ad Specialist' },
    { id: 'E050', name: 'Vivek Joshi', role: 'Marketing Strategist' },
  ];

  // Identify Telecaller
  const isTelecaller = ['E011', 'E012', 'E013', 'E014', 'E015', 'E016', 'E017', 'E018', 'E019', 'E020'].includes(id);

  useEffect(() => {
    const found = allEmployees.find(e => e.id === id);
    setEmployee(found || { id, name: 'Unknown Employee', role: 'N/A' });

    const teamKeys = ['brandingTasks', 'websiteTasks', 'seoTasks', 'campaignTasks', 'telecallerTasks'];
    let collectedTasks = [];

    teamKeys.forEach(key => {
      const allTasks = JSON.parse(localStorage.getItem(key)) || [];
      const myAssigned = allTasks.filter(t => t.assignedTo === id).map(t => ({ ...t, sourceKey: key }));
      collectedTasks = [...collectedTasks, ...myAssigned];
    });

    setMyTasks(collectedTasks);
  }, [id]);

  const handleLinkChange = (index, value) => {
    const updatedTasks = [...myTasks];
    updatedTasks[index].submissionLink = value;
    setMyTasks(updatedTasks);
  };

  const handleAttendedCallsChange = (index, value) => {
    const updatedTasks = [...myTasks];
    updatedTasks[index].manualAttendedCalls = value;
    setMyTasks(updatedTasks);
  };

  const markAsDone = (taskToUpdate) => {
    // Basic Validation
    if (isTelecaller && (!taskToUpdate.manualAttendedCalls || taskToUpdate.manualAttendedCalls === "")) {
      alert("Please enter the number of calls you attended.");
      return;
    }
    // Link validation only for non-telecallers
    if (!isTelecaller && (!taskToUpdate.submissionLink || taskToUpdate.submissionLink.trim() === "")) {
      alert("Please enter a valid link before marking as done.");
      return;
    }

    // 1. Update Local State
    const updatedList = myTasks.map(t => 
      (t.activityCode === taskToUpdate.activityCode && t.clientID === taskToUpdate.clientID) 
      ? { ...t, status: isTelecaller ? 'Call Completed' : 'Completed' } 
      : t
    );
    setMyTasks(updatedList);

    // 2. Update Team Storage
    const sourceKey = taskToUpdate.sourceKey;
    const allTasks = JSON.parse(localStorage.getItem(sourceKey)) || [];
    
    const updatedStorage = allTasks.map(t => {
      if (t.activityCode === taskToUpdate.activityCode && t.clientID === taskToUpdate.clientID) {
        return { 
          ...t, 
          status: isTelecaller ? 'Call Completed' : 'Completed',
          submissionLink: taskToUpdate.submissionLink,
          manualAttendedCalls: taskToUpdate.manualAttendedCalls 
        };
      }
      return t;
    });

    localStorage.setItem(sourceKey, JSON.stringify(updatedStorage));
    
    // 3. Update Personal Storage
    const empKey = `${id}_tasks`;
    const personalTasks = JSON.parse(localStorage.getItem(empKey)) || [];
    const updatedPersonal = personalTasks.map(t => 
       (t.activityCode === taskToUpdate.activityCode && t.clientID === taskToUpdate.clientID)
       ? { 
           ...t, 
           status: isTelecaller ? 'Call Completed' : 'Completed', 
           submissionLink: taskToUpdate.submissionLink, 
           manualAttendedCalls: taskToUpdate.manualAttendedCalls 
         }
       : t
    );
    localStorage.setItem(empKey, JSON.stringify(updatedPersonal));
  };

  const getWorkDescription = (task) => {
    if (task.callsDescription) return task.callsDescription; 
    if (task.description) return task.description; 
    if (task.count) {
        const workName = Object.keys(task.count).find(key => task.count[key] > 0);
        return workName || "General Task";
    }
    return "Assigned Work";
  };

  const getTotalMinutes = (task) => {
    if (!task.minutes) return 0;
    return Object.values(task.minutes).reduce((a, b) => parseInt(a||0) + parseInt(b||0), 0);
  };

  // --- EFFICIENCY CALC ---
  const assignedMinutes = myTasks.reduce((sum, t) => sum + getTotalMinutes(t), 0);
  const usedMinutes = myTasks
    .filter(t => t.status === 'Completed' || t.status === 'Call Completed')
    .reduce((sum, t) => sum + getTotalMinutes(t), 0);
  const efficiencyScore = Math.round((usedMinutes / DAILY_CAPACITY) * 100);

  const getEfficiencyColor = (score) => {
    if (score >= 90) return '#28a745'; 
    if (score >= 70) return '#ffc107'; 
    return '#dc3545'; 
  };

  const getStatusStyle = (status) => {
    switch(status) {
      case 'Completed': 
      case 'Call Completed': return { color: '#28a745', fontWeight: 'bold' };
      case 'Revision': return { color: '#dc3545', fontWeight: 'bold' };
      case 'Not Completed': return { color: '#e74c3c', fontWeight: 'bold' };
      default: return { color: '#e67e22', fontWeight: 'bold' };
    }
  };

  if (!employee) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      {/* Header */}
      <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px', borderLeft: '5px solid #007bff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, color: '#2c3e50' }}>{employee.name} <span style={{ fontSize: '16px', color: '#777' }}>({employee.id})</span></h1>
            <p style={{ margin: '5px 0 0', color: '#007bff', fontWeight: 'bold' }}>{employee.role}</p>
          </div>
          
          <div style={{ textAlign: 'center', background: 'white', padding: '10px 20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <span style={{ display: 'block', fontSize: '12px', color: '#777', marginBottom: '5px' }}>Efficiency</span>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: getEfficiencyColor(efficiencyScore) }}>
              {efficiencyScore}%
            </span>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: '15px', color: '#444' }}>My Assigned Tasks</h3>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Client</th>
              {/* Hide Code for Telecaller */}
              {!isTelecaller && <th>Code</th>}
              <th>Activity Type</th> 
              <th>Work</th>
              
              {/* TELECALLER SPECIFIC: Attend Call */}
              {isTelecaller && <th>Attend Call</th>}
              
              <th>Min</th>
              <th>Link</th>
              <th>Status</th>
              <th>Remark</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {myTasks.length === 0 ? (
              <tr><td colSpan={isTelecaller ? 11 : 10} style={{ textAlign: 'center', padding: '20px', color: '#999' }}>No pending tasks.</td></tr>
            ) : (
              myTasks.map((task, index) => (
                <tr key={index} style={{ backgroundColor: task.status === 'Completed' || task.status === 'Call Completed' ? '#e8f5e9' : task.status === 'Revision' ? '#fff3e0' : 'white' }}>
                  
                  {/* Date */}
                  <td>{task.deliveryDate}</td>
                  
                  {/* Client */}
                  <td style={{ fontWeight: 'bold' }}>{task.client}</td>
                  
                  {/* Code (Hidden for Telecaller) */}
                  {!isTelecaller && (
                    <td><span style={{ background: '#eee', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>{task.activityCode}</span></td>
                  )}
                  
                  {/* Type */}
                  <td>{task.activityType}</td>
                  
                  {/* Work */}
                  <td style={{ color: '#555' }}>{getWorkDescription(task)}</td>
                  
                  {/* Attended Calls Input (Telecaller Only) */}
                  {isTelecaller && (
                    <td>
                      {task.status === 'Call Completed' ? (
                        <span style={{ fontWeight: 'bold', color: '#28a745' }}>{task.manualAttendedCalls}</span>
                      ) : (
                        <input 
                          type="number" 
                          placeholder="0"
                          value={task.manualAttendedCalls || ''}
                          onChange={(e) => handleAttendedCallsChange(index, e.target.value)}
                          style={{ width: '70px', padding: '5px', border: '1px solid #ccc', borderRadius: '4px', textAlign: 'center' }}
                        />
                      )}
                    </td>
                  )}

                  {/* Min */}
                  <td style={{ fontWeight: 'bold', textAlign: 'center' }}>
                    {getTotalMinutes(task)}
                  </td>

                  {/* Link */}
                  <td>
                    {task.status === 'Completed' || task.status === 'Call Completed' ? (
                      task.submissionLink ? <a href={task.submissionLink} target="_blank" rel="noreferrer">View</a> : '-'
                    ) : (
                      <input 
                        type="text" 
                        placeholder="Link..." 
                        value={task.submissionLink || ''}
                        onChange={(e) => handleLinkChange(index, e.target.value)}
                        style={{ padding: '5px', border: '1px solid #ccc', borderRadius: '4px', width: '80px', fontSize: '12px' }}
                      />
                    )}
                  </td>
                  
                  {/* Status */}
                  <td style={getStatusStyle(task.status)}>
                    {task.status}
                  </td>

                  {/* Remark */}
                  <td style={{ color: '#e74c3c', fontSize: '13px', maxWidth: '150px' }}>
                    {task.remarks || "-"}
                  </td>

                  {/* Action */}
                  <td>
                    {task.status !== 'Completed' && task.status !== 'Call Completed' ? (
                      <button 
                        onClick={() => markAsDone(task)}
                        style={{ 
                          padding: '6px 12px', 
                          fontSize: '12px', 
                          background: '#007bff', 
                          color: 'white', 
                          border: 'none', 
                          borderRadius: '4px', 
                          cursor: 'pointer' 
                        }}
                      >
                        {task.status === 'Revision' ? 'Re-Submit' : 'Mark Done'}
                      </button>
                    ) : (
                      <span style={{ color: '#28a745', fontSize: '18px' }}>✔</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeProfile;