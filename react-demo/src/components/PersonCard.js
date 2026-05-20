import React from 'react';
import Person from './Person';

function PersonCard() {
  // Tạo instance của Person class (ES6)
  const person = new Person("John", 25);
  
  return (
    <div style={{
      fontSize: '0.95em',
      color: '#333',
      padding: '12px',
      textAlign: 'center',
      backgroundColor: '#f0f0f0',
      borderRadius: '4px'
    }}>
      <p><strong>Name:</strong> {person.name}</p>
      <p><strong>Age:</strong> {person.age}</p>
      <p style={{ marginTop: '8px', color: '#666', fontSize: '0.9em' }}>
        ✓ ES6 Class Instance - Check console for sayHello()
      </p>
    </div>
  );
}

export default PersonCard;
