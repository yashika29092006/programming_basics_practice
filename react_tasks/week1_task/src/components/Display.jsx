import React from 'react';

function Display(currentValue,setValue) {
    const containerStyle = {
        border: "1px solid black",
        backgroundColor: "#FFE2A8",
        display: "block",
        width: "fit-content",
        padding: "20px",
        fontWeight: "700",
        fontSize: "24px",
        marginTop: "16px"
        
    };
    const handleInc = ()=>{
        setValue((prev) => {
            return Number(prev)+1
        })
    }
    const handleDec = ()=>{
    setValue((prev) => {
        return Number(prev)+1
    })
    }
    return (
        <div style={containerStyle}>
            <p>Current Temperature {currentValue} </p>
            <div>
                <button onClick={handleInc}>Inc</button>
                <button onClick={handleDec}>Dec</button>
            </div>
        </div>
    )
}

export default Display;