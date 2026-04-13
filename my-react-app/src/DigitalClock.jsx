import React,{useEffect,useState} from "react";
function DigitalClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    function formatetime(){
        let hours = time.getHours()
        const minutes = time.getMinutes()
        const seconds = time.getSeconds()
        const meridiem = hours >= 12 ? "PM":"AM"; 
        return `${hours % 12 || 12}:${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")} ${meridiem}`;
    }

    const formattedTime = formatetime();

  

    return (
        <div className="digital-clock-shell">
            <div className="digital-clock-card">
                <span className="digital-clock-time">{formattedTime}</span>
                
            </div>
        </div>
    );
}
export default DigitalClock;