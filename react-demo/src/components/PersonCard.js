import React, { useState } from 'react';
import Person from './Person';

const PersonCard = () => {
  const person = new Person("John Doe", 25);
  const [consoleMsg, setConsoleMsg] = useState("");

  const handleSayHello = () => {
    const result = person.sayHello();
    setConsoleMsg(result);
  };

  return (
    <div className="profile-card">
      <div className="profile-field">
        <span>Name:</span>
        <span>{person.name}</span>
      </div>
      <div className="profile-field">
        <span>Age:</span>
        <span>{person.age}</span>
      </div>
      <div className="profile-field">
        <span>Helper Getter:</span>
        <span>{person.shortInfo}</span>
      </div>

      <button className="action-btn" onClick={handleSayHello}>
        Call sayHello() Method
      </button>

      {consoleMsg && (
        <div className="toast">
          📟 Browser Console: "{consoleMsg}"
        </div>
      )}
    </div>
  );
};

export default PersonCard;
