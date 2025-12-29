import React, { useState, useEffect } from 'react';

const WebsiteTeam = () => {
  const [tasks, setTasks] = useState([]);
  const employees = ['E021', 'E022', 'E023', 'E024', 'E025', 'E026', 'E027', 'E028', 'E029', 'E030'];

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("websiteTasks")) || [];
    setTasks(storedTasks);
  }, []);

  const handleAssign = (index, empID) => {
    if (!empID) return alert("Please select an option!");
    if (empID === "DELETE") {
        handleDelete(index);
        return; 
    }
    const updatedTasks = [...tasks];
    updatedTasks[index].assignedTo = empID;
    updatedTasks[index].status = "Assigned";
    saveTasks(updatedTasks, empID, index);
    alert(`Task assigned to ${empID} successfully!`);
  };

  const handleDelete = (index) => {
    if (window.confirm("⚠️ DELETE WARNING:\nThis will remove the task from this team AND delete the data from the Client Page.\n\nAre you sure?")) {
      const taskToDelete = tasks[index];
      
      // 1. Calculate Amount to subtract
      const taskTotalAmount = Object.values(taskToDelete.amount || {}).reduce((a, b) => a + (parseInt(b)||0), 0);

      // 2. Update Master Client Record
      const allClients = JSON.parse(localStorage.getItem("allClients")) || [];
      const updatedClients = allClients.map(client => {
        if (client.clientID === taskToDelete.clientID) {
           const newClient = { ...client };
           newClient.totalAmount = (parseInt(newClient.totalAmount) || 0) - taskTotalAmount;
           if (newClient.totalAmount < 0) newClient.totalAmount = 0;
           
           // Reset Web Data
           if (newClient.Web) {
               newClient.Web = { ...newClient.Web, count: 0, amount: 0, min: 0 };
           }
           return newClient;
        }
        return client;
      });
      localStorage.setItem("allClients", JSON.stringify(updatedClients));

      // 3. Remove from Website Team
      const updated = tasks.filter((_, i) => i !== index);
      setTasks(updated);
      localStorage.setItem("websiteTasks", JSON.stringify(updated));
    }
  };

  const updateTaskField = (index, field, value) => {
    const updatedTasks = [...tasks];
    updatedTasks[index][field] = value;
    setTasks(updatedTasks);
    localStorage.setItem("websiteTasks", JSON.stringify(updatedTasks));
    const assignedEmp = updatedTasks[index].assignedTo;
    if (assignedEmp) {
        const empKey = `${assignedEmp}_tasks`;
        const empTasks = JSON.parse(localStorage.getItem(empKey)) || [];
        const updatedEmpTasks = empTasks.map(t => (t.activityCode === updatedTasks[index].activityCode && t.clientID === updatedTasks[index].clientID) ? updatedTasks[index] : t);
        localStorage.setItem(empKey, JSON.stringify(updatedEmpTasks));
    }
  };

  const saveTasks = (updatedTasks, empID, index) => {
    setTasks(updatedTasks);
    localStorage.setItem("websiteTasks", JSON.stringify(updatedTasks));
    if (empID) {
        const empKey = `${empID}_tasks`;
        const empTasks = JSON.parse(localStorage.getItem(empKey)) || [];
        empTasks.push(updatedTasks[index]);
        localStorage.setItem(empKey, JSON.stringify(empTasks));
    }
  };

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', color: '#007bff' }}>Website Team Dashboard</h1>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Client</th><th>ID</th><th>Date</th><th>Code</th><th>Type</th><th>Description</th> 
              <th>Count</th><th>Min</th><th>Amt</th><th>Link</th><th>Status</th><th>Remarks</th><th>Action</th><th>Assign</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr><td colSpan="14" style={{textAlign: 'center'}}>No tasks assigned</td></tr>
            ) : (
              tasks.map((task, index) => (
                <TaskRow key={index} index={index} task={task} employees={employees} onAssign={handleAssign} onDelete={handleDelete} onUpdate={updateTaskField} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TaskRow = ({ task, index, employees, onAssign, onDelete, onUpdate }) => {
  const [selectedEmp, setSelectedEmp] = useState(task.assignedTo || "");
  const getTotal = (obj) => Object.values(obj || {}).reduce((a, b) => parseInt(a||0) + parseInt(b||0), 0);
  const getMinutes = (t) => {
    if (t.minutes && Object.keys(t.minutes).length > 0) return getTotal(t.minutes);
    if (t.min) return parseInt(t.min) || 0;
    return 0;
  };
  const handleEditLink = () => {
    const newLink = prompt("Edit Link URL:", task.submissionLink || "");
    if (newLink !== null) onUpdate(index, 'submissionLink', newLink);
  };

  return (
    <tr>
      <td>{task.client}</td><td>{task.clientID}</td><td>{task.deliveryDate}</td><td>{task.activityCode}</td><td>Web (AT009)</td>
      <td style={{ maxWidth: '200px', fontSize: '13px', color: '#555' }}>{task.description || "-"}</td>
      <td style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '14px' }}>{getTotal(task.count)}</td>
      <td>{getMinutes(task)}</td><td>{getTotal(task.amount)}</td>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          {task.submissionLink ? <a href={task.submissionLink} target="_blank" rel="noreferrer" style={{fontSize:'12px', textDecoration:'none'}}>🔗 View</a> : <span style={{color:'#999'}}>-</span>}
          <button onClick={handleEditLink} style={{border:'none', background:'none', cursor:'pointer'}}>✎</button>
        </div>
      </td>
      <td>
        <select value={task.status || 'Pending'} onChange={(e) => onUpdate(index, 'status', e.target.value)} style={{ padding: '4px', borderRadius: '4px', borderColor: task.status === 'Completed' ? '#28a745' : task.status === 'Revision' ? '#dc3545' : '#ced4da', color: task.status === 'Completed' ? '#28a745' : task.status === 'Revision' ? '#dc3545' : 'black', fontWeight: 'bold' }}>
          <option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option><option value="Not Completed">Not Completed</option><option value="Revision">Revision</option>
        </select>
      </td>
      <td><input type="text" placeholder="Add remarks..." defaultValue={task.remarks || ""} onBlur={(e) => onUpdate(index, 'remarks', e.target.value)} style={{ padding: '4px', border: '1px solid #eee', borderRadius: '4px', width: '100%' }} /></td>
      <td>{task.assignedTo ? <span style={{ color: '#27ae60', fontWeight: 'bold', fontSize: '12px' }}>Assigned to {task.assignedTo}</span> : <button onClick={() => onDelete(index)}>Delete</button>}</td>
      <td>
        <div style={{ display: 'flex', gap: '5px' }}>
          <select value={selectedEmp} onChange={(e) => setSelectedEmp(e.target.value)} style={{ padding: '5px', borderRadius: '4px', width: '80px' }}>
            <option value="">Select</option><option value="DELETE" style={{ color: 'red', fontWeight: 'bold' }}>❌ Delete</option>
            {employees.map(emp => <option key={emp} value={emp}>{emp}</option>)}
          </select>
          <button onClick={() => onAssign(index, selectedEmp)} style={{ padding: '5px 8px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Send</button>
        </div>
      </td>
    </tr>
  );
};
export default WebsiteTeam;