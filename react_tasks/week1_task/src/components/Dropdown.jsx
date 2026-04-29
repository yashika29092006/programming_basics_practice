import { useState } from "react";
import "./Dropdown.css";

function Dropdown(props) {
  const [city, setCity] = useState("Chennai");
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="box" onClick={() => setShow(!show)}>
        <h3>{city}</h3>
        <h3 className="select">Select</h3>
      </div>


      {show & (
        <div className="list">
          {props.cities.map((item, index) => (
            <p
              key={index}
              onClick={() => {
                setCity(item);
                setShow(false);
              }}
            >
              {item}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
