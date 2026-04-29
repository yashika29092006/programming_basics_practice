import {useEffect,useRef} from"react";
function AutoFocus(){
    const inputs = useRef(null)

    useEffect(()=>{
        inputs.current.focus();
    },[]);
    return <input ref={inputs} placeholder="Enter"/>;
}
export default AutoFocus;