import React,{useState,useRef,useEffect} from "react";
function StopWatch() {
     const [Isrunning, setIsRunning] = useState(false);
     const [elapsedtime, setelapsedTime] = useState(0);
     const intervalRef = useRef(null);
     const startTimeRef = useRef(0);
    useEffect(() => {
        if (Isrunning) {
            intervalRef.current = setInterval(() => {
                setelapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        } 
        return () => {
            clearInterval(intervalRef.current);
        }
    }, [Isrunning]);
    function start() {
        if (Isrunning) return;
        startTimeRef.current = Date.now() - elapsedtime;
        setIsRunning(true);

    }
    function stop() {
        if (!Isrunning) return;
        clearInterval(intervalRef.current);
        setIsRunning(false);

    }
    function reset() {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setelapsedTime(0);
        startTimeRef.current = 0;

    }
    function formatTime() {
        let seconds = Math.floor(elapsedtime / 1000) % 60;
        let minutes = Math.floor(elapsedtime / (1000 * 60)) % 60;
        let hours = Math.floor(elapsedtime / (1000 * 60 * 60)) % 24;
        let milliseconds = elapsedtime % 1000;
          return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return(
        <section className="stopwatch-card">
            <div className="stopwatch-orb" aria-hidden="true"></div>
            <h1 className="stopwatch-title">Stopwatch</h1>
            <p className="stopwatch-status">{Isrunning ? "Running" : "Paused"}</p>
            <div className="stopwatch-display">{formatTime(elapsedtime)}</div>
            <div className="stopwatch-actions">
                <button onClick={start} className="sw-btn sw-start" disabled={Isrunning}>Start</button>
                <button onClick={stop} className="sw-btn sw-stop" disabled={!Isrunning}>Stop</button>
                <button onClick={reset} className="sw-btn sw-reset">Reset</button>
            </div>
        </section>
    )   
}
export default StopWatch;