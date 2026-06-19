import { useState, useEffect } from "react";
import './App.css';

function DigitalClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="full-div">
            <h1 className="head">Digital Clock</h1>
            <h2 style={{color:"gold"}}>24-hours|1,440-minutes|86,400-seconds
              <br></br>  <span style={{color:"red",fontStyle:"italic",display:"flex",justifyContent:"center"}}>"Time is very Expensive"</span>
            </h2>
            <h2 className="time">{time.toLocaleTimeString("en-GB")}</h2>
        </div>
    );
}
 
export default DigitalClock;