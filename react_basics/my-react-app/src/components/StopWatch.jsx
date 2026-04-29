import React, { useEffect, useState } from "react";

function StopWatch() {
  const [minutes, setMinutes] = useState(0);
    const [second, setSeconds] = useState(0);
    const [isRun, setIsRun] = useState(false);

    const handleStart = () => setIsRun(true);
    const handleReset = () => {
        setMinutes(0);
        setSeconds(0);
        setIsRun(false);
    };
    const handlePause = () => setIsRun((prev)=>!prev)
    useEffect(() => {
        if (isRun == true) {
          // mounting
          const interval = setInterval(() => {
            setSeconds((second) => {
              if (second == 59) {
                setMinutes(minutes + 1);
                return 0;
              } else {
                return second + 1;
              }
            });
          }, 1000);
          return () => clearInterval(interval);
        }
    })


  return (
    <div>
      <h1>
        {String(minutes).padStart(2,"0")} : {String(second).padStart(2,"0")}
      </h1>
      <div>
        <button onClick={handleStart}>Start</button>
              <button onClick={handleReset}>Reset</button>
              <button onClick={handlePause}>Pause</button>
      </div>
    </div>
  );
}

export default StopWatch;
