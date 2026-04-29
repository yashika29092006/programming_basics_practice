import React from "react";
import "../components/File.css"
import { useState } from 'react'

// export function Form() {
//     return (
//       <div className="container">
//         <form>
//           <label>Name</label>
//           <input className="name"></input>
//           <label>Email</label>
//           <input className="name"></input>
//           <label>Phone</label>
//           <input className="name"></input>
//           <label>City</label>
//           <input className="name"></input>
//           <label>Name</label>
//           <input type='checkbox'></input>
//         </form>
//       </div>
//     );
// }

function Form() {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      city: "",
      food: null,
    });
    return (
      <div>
        <div className="container">
          <form>
            <label htmlFor="name">Name</label>
            <input type="text"></input>
            <label htmlFor="name">Email</label>
            <input type="text"></input>
            <label htmlFor="name">Phone</label>
            <input type="text"></input>
            <label htmlFor="name">City</label>
            <input type="text"></input>
            <div>
              <label>Food</label>
              <input type="checkbox"></input>
              <label>Breakfast</label>
              <input type="checkbox"></input>
              <label>Lunch</label>
              <input type="checkbox"></input>
              <label>dinner</label>
            </div>
            <div>
              <button type="sumbit">Sumbit</button>
            </div>
          </form>
        </div>
        <div>
          <table>
            <thead>
              <th>
                <td>Name</td>
                <td>Email</td>
                <td>Phone</td>
                <td>city</td>
                <td>Food</td>
              </th>
            </thead>
          </table>
        </div>
      </div>
    );
}

export default Form;
