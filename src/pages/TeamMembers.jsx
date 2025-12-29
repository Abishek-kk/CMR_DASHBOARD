import React from 'react';
import { Link } from 'react-router-dom';

const TeamMembers = () => {
  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#007bff' }}>Team Members Directory</h1>

      {/* 1. Branding & Creatives Team (E001 - E010) */}
      <div className="team-section">
        <h2>Branding & Creatives Team</h2>
        <TeamTable members={[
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
        ]} />
      </div>

      {/* 2. Telecaller Team (E011 - E020) - NEW ADDITION */}
      <div className="team-section">
        <h2>Telecaller Team</h2>
        <TeamTable members={[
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
        ]} />
      </div>

      {/* 3. Website Team (E021 - E030) */}
      <div className="team-section">
        <h2>Website Team</h2>
        <TeamTable members={[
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
        ]} />
      </div>

      {/* 4. SEO Team (E031 - E040) */}
      <div className="team-section">
        <h2>SEO Team</h2>
        <TeamTable members={[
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
        ]} />
      </div>

      {/* 5. Campaign Team (E041 - E050) */}
      <div className="team-section">
        <h2>Campaign Team</h2>
        <TeamTable members={[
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
        ]} />
      </div>

    </div>
  );
};

// Reusable Table Component
const TeamTable = ({ members }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
    <thead>
      <tr>
        <th>Employee ID</th>
        <th>Name</th>
        <th>Role</th>
      </tr>
    </thead>
    <tbody>
      {members.map(m => (
        <tr key={m.id}>
          <td><Link to={`/employee-profile/${m.id}`} className="emp-id">{m.id}</Link></td>
          <td>{m.name}</td>
          <td>{m.role}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default TeamMembers;