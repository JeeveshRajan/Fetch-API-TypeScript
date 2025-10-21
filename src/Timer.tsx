import React, { useState, useEffect } from "react";

// ✅ Define the type for our state
interface TimerState {
    seconds: number;
    isRunning: boolean;
}

const Timer: React.FC = () => {
    // ✅ useState with type safety
    const [timer, setTimer] = useState<TimerState>({
        seconds: 0,
        isRunning: false,
    });

    // ✅ Effect to handle timer updates
    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (timer.isRunning) {
            interval = setInterval(() => {
                setTimer((prev) => ({ ...prev, seconds: prev.seconds + 1 }));
            }, 1000);
        }

        // ✅ Cleanup on stop/unmount
        return () => clearInterval(interval);
    }, [timer.isRunning]);

    // ✅ Start, Stop, Reset handlers
    const startTimer = () => setTimer({ ...timer, isRunning: true });
    const stopTimer = () => setTimer({ ...timer, isRunning: false });
    const resetTimer = () => setTimer({ seconds: 0, isRunning: false });

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>⏱ Timer: {timer.seconds}s</h1>
            <button onClick={startTimer} disabled={timer.isRunning}>
                Start
            </button>
            <button onClick={stopTimer} disabled={!timer.isRunning}>
                Stop
            </button>
            <button onClick={resetTimer}>Reset</button>
        </div>
    );
};

export default Timer;
