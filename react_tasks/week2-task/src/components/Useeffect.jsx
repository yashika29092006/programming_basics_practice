import { useEffect, useState } from "react";

function Useeffect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("count changed:",count)
    }, [count])
    function handleClick() {
        setCount(count+1)
    }
    return (
        <div>
            <h3>{count}</h3>
            <button onClick={handleClick}>Inc</button>
        </div>
    )

}
export default Useeffect;