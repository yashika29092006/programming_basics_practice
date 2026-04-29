import { useRef } from "react";
import "../App.css";

function FocusInput() {
    const inputRef = useRef(null);

    return (
        <div>
            <input ref={inputRef} placeholder="Type here..." />
            <br /><br />
            <button onClick={() => inputRef.current.focus()}>
                Focus Input
            </button>
        </div>
    );
}

export default FocusInput;

