import React from 'react';

function Dashboard() {
  return (
    <div>
      <input type="text"></input>
      <br />
      <select name="profile">
        <option>User</option>
        <option>Manager</option>
      </select>
      <br></br>
      <select name='rating'>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
      </select>
    </div>
  );
}

export default Dashboard