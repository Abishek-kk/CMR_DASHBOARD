import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [clientInfo, setClientInfo] = useState({
    clientName: '', industry: '', deliveryDate: '', phone: '', email: ''
  });
  const [activeService, setActiveService] = useState('Web');
  
  // 1. Updated State: Added 'min' to Calls
  const [deliverables, setDeliverables] = useState({
    Web: { checked: false, count: 1, amount: 0, min: 0, description: '' },
    SEO: { checked: false, count: 1, amount: 0, min: 0, description: '' },
    Campaign: { checked: false, count: 1, amount: 0, min: 0, description: '' },
    Calls: { checked: false, count: 0, amount: 0, min: 0, description: '' }, // Added min here
    Posters: { checked: false, count: 0, min: 0, amo: 0 },
    Reels: { checked: false, count: 0, min: 0, amo: 0 },
    Shorts: { checked: false, count: 0, min: 0, amo: 0 },
    Longform: { checked: false, count: 0, min: 0, amo: 0 },
    Carousel: { checked: false, count: 0, min: 0, amo: 0 },
    EventDay: { checked: false, count: 0, amo: 0 },
    Blog: { checked: false, count: 0, min: 0, amo: 0 } 
  });

  const [existingClients, setExistingClients] = useState([]);
  const [tableRows, setTableRows] = useState([]);
  
  const [showAssignDropdown, setShowAssignDropdown] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const savedClients = JSON.parse(localStorage.getItem("allClients")) || [];
    setExistingClients(savedClients);
    setTableRows(savedClients.filter(c => !c.isArchived)); 
  }, []);

  const generateClientID = () => {
    if (existingClients.length === 0) return "C001";
    const ids = existingClients.map(c => parseInt(c.clientID.replace("C", ""), 10));
    const maxId = Math.max(...ids);
    return "C" + String(maxId + 1).padStart(3, '0');
  };

  const generateActivityCode = (clientID, type, countSequence = 1) => {
    const date = new Date();
    const yearDigit = date.getFullYear().toString().slice(-1); 
    const month = date.getMonth() + 1; 
    const cleanIdString = clientID.replace(/c/ig, "").trim();
    const clientNum = parseInt(cleanIdString, 10).toString(); 
    
    let typeCode = 'GEN';
    if (type === 'Web') typeCode = 'W';
    else if (type === 'SEO') typeCode = 'S';
    else {
      const typeMap = {
        Posters: 'P', Reels: 'R', Shorts: 'S', Longform: 'L',   
        Carousel: 'C', EventDay: 'ED', Blog: 'B', JobWork: 'JW',
        Campaign: 'CA', Calls: 'CL'
      };
      typeCode = typeMap[type] || 'GEN';
    }
    return `${yearDigit}${month}${clientNum}${typeCode}${countSequence}`;
  };

  const handleInputChange = (e) => setClientInfo({ ...clientInfo, [e.target.id]: e.target.value });

  const handleDeliverableChange = (key, field, value) => {
    setDeliverables(prev => {
      const current = { ...prev[key] };
      if (field === 'checked') {
        current.checked = value;
        if (!value) {
           current.count = 0; current.min = 0; current.amo = 0; current.amount = 0; current.description = '';
        } else if (['Web', 'SEO', 'Campaign'].includes(key)) {
          current.count = 1;
        }
      } else if (field === 'description') {
        current.description = value;
      } else {
        current[field] = parseInt(value) || 0;
      }
      return { ...prev, [key]: current };
    });
  };

  const handleAssignClient = (clientID) => {
    const client = existingClients.find(c => c.clientID === clientID);
    if (client) {
      setClientInfo({
        clientName: client.clientName, industry: client.industry,
        deliveryDate: client.deliveryDate, phone: client.phone, email: client.email
      });
      setShowAssignDropdown(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isAnySelected = Object.values(deliverables).some(d => d.checked);
    if (!isAnySelected) {
      setFormError('Please select at least one deliverable.');
      setTimeout(() => setFormError(''), 3000);
      return;
    }

    const existingMatch = existingClients.find(c => 
      c.clientName.trim().toLowerCase() === clientInfo.clientName.trim().toLowerCase() && 
      c.phone.trim() === clientInfo.phone.trim()
    );

    let finalRecord;
    let clientID;

    if (existingMatch) {
      clientID = existingMatch.clientID;
      const mergedDeliverables = {};
      const newActivityCodes = { ...existingMatch.activityCodes };

      Object.keys(deliverables).forEach(key => {
        const newItem = deliverables[key];
        const oldItem = existingMatch[key] || { count: 0, amount: 0, min: 0, description: '' }; 
        
        if (newItem.checked) {
            const newCount = (parseInt(oldItem.count) || 0) + 1;
            newActivityCodes[key] = generateActivityCode(clientID, key, newCount);
        }

        mergedDeliverables[key] = {
          checked: newItem.checked || oldItem.checked, 
          count: (parseInt(oldItem.count) || 0) + (newItem.checked ? (parseInt(newItem.count) || 0) : 0),
          amount: (parseInt(oldItem.amount || oldItem.amo) || 0) + (newItem.checked ? (parseInt(newItem.amount || newItem.amo) || 0) : 0),
          min: (parseInt(oldItem.min) || 0) + (newItem.checked ? (parseInt(newItem.min) || 0) : 0),
          description: newItem.description || oldItem.description || ''
        };
      });

      const totalAmt = Object.values(mergedDeliverables).reduce((sum, item) => sum + (item.amount || 0), 0);

      finalRecord = { 
        ...existingMatch, ...clientInfo, clientID, 
        ...mergedDeliverables, activityCodes: newActivityCodes, totalAmount: totalAmt,
        isArchived: false 
      };
      alert(`Client Matched! Updating tasks for: ${clientID}`);
    } else {
      clientID = generateClientID();
      const activityCodes = {};
      
      Object.keys(deliverables).forEach(key => {
        if (deliverables[key].checked) {
          activityCodes[key] = generateActivityCode(clientID, key, 1);
        }
      });

      finalRecord = {
        clientID, ...clientInfo, ...deliverables, activityCodes,
        totalAmount: Object.values(deliverables).reduce((sum, item) => sum + (item.amo || item.amount || 0), 0),
        isArchived: false
      };
      alert(`New Client Created! Assigned ID: ${clientID}`);
    }

    let updatedClients;
    if (existingMatch) {
      updatedClients = existingClients.map(c => c.clientID === clientID ? finalRecord : c);
    } else {
      updatedClients = [...existingClients, finalRecord];
    }

    localStorage.setItem("allClients", JSON.stringify(updatedClients));
    setExistingClients(updatedClients);
    setTableRows(updatedClients.filter(c => !c.isArchived)); 
  };

  const handleSendToTeam = (row, teamName) => {
    if (!teamName || teamName === "Select Team") return alert("Please select a team!");
    const taskKey = `${teamName.toLowerCase()}Tasks`; 
    let newTask = {};
    
    const displayCode = Object.values(row.activityCodes || {})[0] || "PENDING";

    const baseTask = {
      client: row.clientName, clientID: row.clientID, activityCode: displayCode,
      activityType: row.industry, deliveryDate: row.deliveryDate, phone: row.phone, email: row.email, status: "Pending"
    };

    if (teamName === "Website" || teamName === "SEO" || teamName === "Campaign") {
      const dataKey = teamName === "Website" ? "Web" : teamName;
      const serviceCode = row.activityCodes?.[dataKey] || displayCode;
      
      newTask = {
        ...baseTask, activityCode: serviceCode,
        count: { [dataKey]: row[dataKey]?.count || 0 },
        amount: { [dataKey]: row[dataKey]?.amo || row[dataKey]?.amount || 0 },
        minutes: { [dataKey]: row[dataKey]?.min || 0 }, 
        description: row[dataKey]?.description || ''
      };

    } else if (teamName === "Telecaller") {
       const callCode = row.activityCodes?.['Calls'] || displayCode;
       newTask = {
        ...baseTask, activityCode: callCode,
        count: { Calls: row.Calls?.count || 0 },
        amount: { Calls: row.Calls?.amount || 0 },
        callsDescription: row.Calls?.description || '',
        minutes: { Calls: row.Calls?.min || 0 } // 3. Updated Logic: Pass minutes correctly
      };
    } else {
      const brandingCode = row.activityCodes?.['Posters'] || row.activityCodes?.['Reels'] || displayCode;
      newTask = {
        ...baseTask, activityCode: brandingCode,
        minutes: {
          Posters: row.Posters?.min, Reels: row.Reels?.min, Shorts: row.Shorts?.min, 
          Longform: row.Longform?.min, Carousel: row.Carousel?.min, Blog: row.Blog?.min
        },
        amount: {
          Posters: row.Posters?.amo, Reels: row.Reels?.amo, Shorts: row.Shorts?.amo, 
          Longform: row.Longform?.amo, Carousel: row.Carousel?.amo, "Event Day": row.EventDay?.amo, 
          Blog: row.Blog?.amo, Calls: row.Calls?.amount
        },
        count: {
          Posters: row.Posters?.count, Reels: row.Reels?.count, Shorts: row.Shorts?.count, 
          Longform: row.Longform?.count, Carousel: row.Carousel?.count, "Event Day": row.EventDay?.count, 
          Blog: row.Blog?.count, Calls: row.Calls?.count
        },
        callsDescription: row.Calls?.description || ''
      };
    }

    const existingTasks = JSON.parse(localStorage.getItem(taskKey)) || [];
    existingTasks.push(newTask);
    localStorage.setItem(taskKey, JSON.stringify(existingTasks));

    const updatedList = existingClients.map(client => 
        client.clientID === row.clientID ? { ...client, isArchived: true } : client
    );

    localStorage.setItem("allClients", JSON.stringify(updatedList));
    setExistingClients(updatedList);
    setTableRows(updatedList.filter(c => !c.isArchived));

    alert(`Work Assigned to ${teamName}. Row removed from Dashboard View.`);
  };

  const renderReqItem = (key, label, hasMinutes = true) => {
    const item = deliverables[key];
    return (
      <label className="req-item" key={key}>
        <div style={{display: 'flex', alignItems: 'center', width: '100%'}}>
            <input 
            type="checkbox" 
            checked={item.checked} 
            onChange={(e) => handleDeliverableChange(key, 'checked', e.target.checked)}
            />
            <span style={{ width: '100px', fontWeight: '500' }}>{label}</span>
            <div className="compact-group">
            <input 
                type="number" className="req-count" placeholder="Cnt"
                disabled={!item.checked} value={item.count}
                onChange={(e) => handleDeliverableChange(key, 'count', e.target.value)}
            />
            <span>/ Amo:</span>
            <input 
                type="number" className="req-amount" placeholder="Amt"
                disabled={!item.checked} value={item.amo || item.amount || 0}
                onChange={(e) => handleDeliverableChange(key, 'amount', e.target.value)}
            />
            {hasMinutes && (
                <>
                <span>Min:</span>
                <input 
                    type="number" className="req-minutes" placeholder="Min"
                    disabled={!item.checked} value={item.min}
                    onChange={(e) => handleDeliverableChange(key, 'min', e.target.value)}
                />
                </>
            )}
            </div>
        </div>
      </label>
    );
  };

  const getViewMode = () => {
    if (deliverables.Calls.checked) return 'CALLS';
    if (deliverables[activeService].checked) {
      if (activeService === 'Web') return 'WEB';
      if (activeService === 'SEO') return 'SEO';
      if (activeService === 'Campaign') return 'CAMPAIGN';
    }
    return 'STANDARD';
  };

  const viewMode = getViewMode();

  return (
    <div className="container" style={{ position: 'relative' }}>
      <h1>Client Request Dashboard</h1>

      <div style={{ position: 'absolute', top: '30px', right: '40px' }}>
        <button onClick={() => setShowAssignDropdown(!showAssignDropdown)}>
          🔄 Assign Client
        </button>
        {showAssignDropdown && (
          <div style={{ position: 'absolute', right: 0, top: '45px', background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '8px', zIndex: 100, minWidth: '200px', maxHeight: '200px', overflowY: 'auto' }}>
            <p style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Select existing client:</p>
            {existingClients.length === 0 && <p style={{fontSize:'12px'}}>No clients found</p>}
            {existingClients.map(c => (
              <div 
                key={c.clientID} 
                onClick={() => handleAssignClient(c.clientID)}
                style={{ padding: '5px', cursor: 'pointer', borderBottom: '1px solid #eee', fontSize: '13px' }}
              >
                {c.clientID} - {c.clientName}
              </div>
            ))}
          </div>
        )}
      </div>

      <form className="form-section" onSubmit={handleSubmit}>
        <div className="form-grid">
          <input type="text" id="clientName" placeholder="Client Name" value={clientInfo.clientName} onChange={handleInputChange} required />
          <input type="text" id="industry" placeholder="Industry" value={clientInfo.industry} onChange={handleInputChange} required />
          <input type="date" id="deliveryDate" value={clientInfo.deliveryDate} onChange={handleInputChange} required />
          <input type="tel" id="phone" placeholder="Phone Number" value={clientInfo.phone} onChange={handleInputChange} required />
          <input type="email" id="email" placeholder="Email ID" value={clientInfo.email} onChange={handleInputChange} required />
        </div>

        <h3 className="section-title">Monthly Deliverable Requirements</h3>
        
        <div className="requirements-grid">
          
          <label className="req-item" style={{flexDirection: 'column', alignItems: 'flex-start'}}>
            <div style={{display: 'flex', alignItems: 'center', width: '100%', marginBottom: deliverables[activeService].checked ? '10px' : '0'}}>
                <input 
                  type="checkbox" 
                  checked={deliverables[activeService].checked} 
                  onChange={(e) => handleDeliverableChange(activeService, 'checked', e.target.checked)}
                />
                <select 
                  value={activeService}
                  onChange={(e) => setActiveService(e.target.value)}
                  style={{ width: '100px', fontWeight: '500', marginRight: '10px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                >
                  <option value="Web">Web</option>
                  <option value="SEO">SEO</option>
                  <option value="Campaign">Campaign</option>
                </select>
                
                <div className="compact-group">
                    <input type="number" className="req-count" placeholder="Cnt" disabled value={deliverables[activeService].count} />
                    <span>/ Amo:</span>
                    <input 
                        type="number" className="req-amount" placeholder="Amt"
                        disabled={!deliverables[activeService].checked} 
                        value={deliverables[activeService].amount}
                        onChange={(e) => handleDeliverableChange(activeService, 'amount', e.target.value)}
                    />
                    <span>Min:</span>
                    <input 
                        type="number" className="req-minutes" placeholder="Min"
                        disabled={!deliverables[activeService].checked} 
                        value={deliverables[activeService].min}
                        onChange={(e) => handleDeliverableChange(activeService, 'min', e.target.value)}
                    />
                </div>
            </div>
            {deliverables[activeService].checked && (
                <input 
                    type="text" 
                    placeholder={`Enter ${activeService} Description...`} 
                    value={deliverables[activeService].description}
                    onChange={(e) => handleDeliverableChange(activeService, 'description', e.target.value)}
                    style={{ width: '100%', fontSize: '13px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
            )}
          </label>

          {renderReqItem('Posters', 'Post (P)')}
          {renderReqItem('Reels', 'Reel (R)')}
          {renderReqItem('Shorts', 'Shorts (YTS)')}
          {renderReqItem('Longform', 'Longform (YT)')}
          {renderReqItem('Carousel', 'Carousel (C)')}
          {renderReqItem('EventDay', 'Event Day', false)}
          {renderReqItem('Blog', 'Blog')}
          
          <label className="req-item" style={{flexDirection: 'column', alignItems: 'flex-start'}}>
            <div style={{display: 'flex', alignItems: 'center', width: '100%', marginBottom: deliverables.Calls.checked ? '10px' : '0'}}>
                <input 
                  type="checkbox" 
                  checked={deliverables.Calls.checked} 
                  onChange={(e) => handleDeliverableChange('Calls', 'checked', e.target.checked)}
                />
                <span style={{ width: '100px', fontWeight: '500' }}>Calls</span>
                <div className="compact-group">
                    <input 
                        type="number" className="req-count" placeholder="Cnt"
                        disabled={!deliverables.Calls.checked} 
                        value={deliverables.Calls.count}
                        onChange={(e) => handleDeliverableChange('Calls', 'count', e.target.value)}
                    />
                    <span>/ Amo:</span>
                    <input 
                        type="number" className="req-amount" placeholder="Amt"
                        disabled={!deliverables.Calls.checked} 
                        value={deliverables.Calls.amount}
                        onChange={(e) => handleDeliverableChange('Calls', 'amount', e.target.value)}
                    />
                    {/* 2. Added Min Input for Calls */}
                    <span>Min:</span>
                    <input 
                        type="number" className="req-minutes" placeholder="Min"
                        disabled={!deliverables.Calls.checked} 
                        value={deliverables.Calls.min}
                        onChange={(e) => handleDeliverableChange('Calls', 'min', e.target.value)}
                    />
                </div>
            </div>
            {deliverables.Calls.checked && (
                <input 
                    type="text" 
                    placeholder="Enter Call Description..." 
                    value={deliverables.Calls.description}
                    onChange={(e) => handleDeliverableChange('Calls', 'description', e.target.value)}
                    style={{ width: '100%', fontSize: '13px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
            )}
          </label>

        </div>

        {formError && <p className="error-msg" style={{ color: 'red', textAlign: 'center', marginTop: '10px' }}>{formError}</p>}
        <button type="submit" style={{ marginTop: '20px' }}>Submit Request</button>
      </form>

      <div className="table-container">
        <table>
          <thead>
            {viewMode === 'WEB' && (
              <tr>
                <th>Client</th><th>Industry</th><th>DeliveryDate</th><th>Phone</th><th>Email</th>
                <th>Web (Count)</th><th>Web (Amount)</th><th>min</th><th>description</th><th>Assign To</th>
              </tr>
            )}
            {viewMode === 'SEO' && (
              <tr>
                <th>Client</th><th>Industry</th><th>DeliveryDate</th><th>Phone</th><th>Email</th>
                <th>seo(Count)</th><th>seo(Amount)</th><th>min</th><th>description</th><th>Assign To</th>
              </tr>
            )}
            {viewMode === 'CAMPAIGN' && (
              <tr>
                <th>Client</th><th>Industry</th><th>DeliveryDate</th><th>Phone</th><th>Email</th>
                <th>cam (Count)</th><th>cam(Amount)</th><th>min</th><th>description</th><th>Assign To</th>
              </tr>
            )}
            {/* 4. Added Min Header in Calls Table */}
            {viewMode === 'CALLS' && (
              <tr>
                <th>Client</th><th>Industry</th><th>DeliveryDate</th><th>Phone</th><th>Email</th>
                <th>call assigned</th><th>min</th><th>description</th><th>Assign To</th>
              </tr>
            )}
            {viewMode === 'STANDARD' && (
              <tr>
                <th>Client</th><th>Industry</th><th>DeliveryDate</th><th>Phone</th><th>Email</th>
                <th>P (Count/Amo)</th><th>(Min)</th>
                <th>R (Count/Amo)</th><th>(Min)</th>
                <th>YTS (Count/Amo)</th><th>(Min)</th>
                <th>YT (Count/Amo)</th><th>(Min)</th>
                <th>C (Count/Amo)</th><th>(Min)</th>
                <th>ED (Count/Amo)</th>
                <th>blog(count/amo)</th><th>(min)</th>
                <th>Assign To</th>
              </tr>
            )}
          </thead>
          <tbody>
            {tableRows.length === 0 ? (
              <tr><td colSpan="10" style={{textAlign: 'center', padding: '20px'}}>No Pending Client Requests</td></tr>
            ) : (
              tableRows.map((row, idx) => (
                <TableRow 
                  key={idx} 
                  row={row} 
                  viewMode={viewMode}
                  onSend={handleSendToTeam} 
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TableRow = ({ row, viewMode, onSend }) => {
  const [selectedTeam, setSelectedTeam] = useState("");

  const getCount = (item) => item?.count || 0;
  const getAmount = (item) => item?.amo || item?.amount || 0;
  const getMinutes = (item) => item?.min || 0;

  return (
    <tr>
      <td>{row.clientName}</td>
      <td>{row.industry}</td>
      <td>{row.deliveryDate}</td>
      <td>{row.phone}</td>
      <td>{row.email}</td>

      {viewMode === 'WEB' && (
        <>
          <td>{getCount(row.Web)}</td>
          <td>₹{getAmount(row.Web)}</td>
          <td>{getMinutes(row.Web)}</td>
          <td style={{maxWidth: '150px', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {row.Web?.description || '-'}
          </td>
        </>
      )}

      {viewMode === 'SEO' && (
        <>
          <td>{getCount(row.SEO)}</td>
          <td>₹{getAmount(row.SEO)}</td>
          <td>{getMinutes(row.SEO)}</td>
          <td style={{maxWidth: '150px', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {row.SEO?.description || '-'}
          </td>
        </>
      )}

      {viewMode === 'CAMPAIGN' && (
        <>
          <td>{getCount(row.Campaign)}</td>
          <td>₹{getAmount(row.Campaign)}</td>
          <td>{getMinutes(row.Campaign)}</td>
          <td style={{maxWidth: '150px', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {row.Campaign?.description || '-'}
          </td>
        </>
      )}

      {/* 5. Added Min Data in Calls Row */}
      {viewMode === 'CALLS' && (
        <>
          <td>{getCount(row.Calls)}</td>
          <td>{getMinutes(row.Calls)}</td> 
          <td style={{maxWidth: '150px', fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis'}}>
            {row.Calls?.description || '-'}
          </td>
        </>
      )}

      {viewMode === 'STANDARD' && (
        <>
          <td>{getCount(row.Posters)}/{getAmount(row.Posters)}</td>
          <td>{getMinutes(row.Posters)}</td>
          
          <td>{getCount(row.Reels)}/{getAmount(row.Reels)}</td>
          <td>{getMinutes(row.Reels)}</td>
          
          <td>{getCount(row.Shorts)}/{getAmount(row.Shorts)}</td>
          <td>{getMinutes(row.Shorts)}</td>
          
          <td>{getCount(row.Longform)}/{getAmount(row.Longform)}</td>
          <td>{getMinutes(row.Longform)}</td>
          
          <td>{getCount(row.Carousel)}/{getAmount(row.Carousel)}</td>
          <td>{getMinutes(row.Carousel)}</td>
          
          <td>{getCount(row.EventDay)}/{getAmount(row.EventDay)}</td>
          
          <td>{getCount(row.Blog)}/{getAmount(row.Blog)}</td>
          <td>{getMinutes(row.Blog)}</td>
        </>
      )}

      <td style={{ minWidth: '180px' }}>
        <select 
          value={selectedTeam} 
          onChange={(e) => setSelectedTeam(e.target.value)}
          style={{ marginBottom: '5px', width: '100%', padding: '5px' }}
        >
          <option value="">Select Team</option>
          <option value="Website">Website Team</option>
          <option value="Branding">Branding Team</option>
          <option value="SEO">SEO Team</option>
          <option value="Campaign">Campaign Team</option>
          <option value="Telecaller">Telecaller Team</option>
        </select>
        <button 
          onClick={() => onSend(row, selectedTeam)}
          style={{ 
            padding: '6px 12px', 
            fontSize: '12px', 
            width: '100%', 
            background: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer' 
          }}
        >
          Send
        </button>
      </td>
    </tr>
  );
};

export default Dashboard;