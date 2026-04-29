import { useState } from "react";
import "./App.css";

function Popup() {
  const [show, setShow] = useState(false);

  return (
    <div className="main">
      <button className="open-btn" onClick={() => setShow(true)}>
        Open Dialog Box
      </button> 

      {show ===false &&(
        <div className="dialog">
          <h2>Congrats !!</h2>
          <p>You have opened a Dialog Box !!</p>

          <button className="close-btn" onClick={() => setShow(false)}>
            Close Dialog Box
          </button>
        </div>
      )}
    </div>
  );
}
export default Popup;
