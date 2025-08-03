import React from 'react';
import './App.css';

function ProfilePage() {
  return (
    <div className="App" style={{ padding: '30px' }}>
      <div className="card" style={cardStyle}>
        <h1>ชื่อ: อารักษ์ ลิบน้อย</h1>
        <h2>รหัสนักศึกษา: 66130503</h2>
        <img
          src="/8126827f-0ebb-4682-88b0-cfb366a8ffb2.png"
          alt="รูปนักศึกษา"
          style={imageStyle}
        />

        {/* ปุ่ม GitHub ตรงกลาง */}
        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <a
            href="https://github.com/ARRUKlib/FinalExam.git"
            target="_blank"
            rel="noopener noreferrer"
            style={buttonStyle}
          >
            🔗 ดู Source Code บน GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  padding: '30px',
  maxWidth: '500px',
  margin: '0 auto',
  textAlign: 'center',
};

const imageStyle = {
  width: '250px',
  borderRadius: '12px',
  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
  marginTop: '20px',
};

const buttonStyle = {
  display: 'inline-block',
  padding: '12px 20px',
  backgroundColor: '#24292e',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  textDecoration: 'none',
  fontSize: '16px',
};

export default ProfilePage;
