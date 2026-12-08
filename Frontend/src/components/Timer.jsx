import React from 'react'
import {
    CircularProgressbar,
    buildStyles
} from 'react-circular-progressbar';

import 'react-circular-progressbar/dist/styles.css';

function Timer({ timeLeft, totalTime }) {

    const percentage = totalTime > 0
        ? Math.max(0, Math.min(100, (timeLeft / totalTime) * 100))
        : 0;

    // changing color according to remaining time

    const timerColor =
        percentage <= 15 ? "#ef4444" :
        percentage <= 35 ? "#f59e0b" :
        "#16a34a";

    return (
        <div className="flex flex-col items-center justify-center gap-2">

            {/* circular timer */}

            <div className={`relative w-24 h-24
                ${percentage <= 15 && timeLeft > 0
                    ? "animate-pulse" : ""}`}>

                <CircularProgressbar
                    value={percentage}
                    strokeWidth={7}
                    styles={buildStyles({
                        pathColor: timerColor,
                        trailColor: "#e5e7eb",
                        strokeLinecap: "round",
                        pathTransitionDuration: 0.5
                    })}
                />

                {/* timer text */}

                <div className="absolute inset-0 flex flex-col
                    items-center justify-center">

                    <span
                        className="text-2xl font-bold tabular-nums"
                        style={{ color: timerColor }}
                    >
                        {Math.max(0, timeLeft)}s
                    </span>

                    <span className="text-[9px] font-semibold
                        tracking-wider text-gray-400">
                        TIME LEFT
                    </span>

                </div>

            </div>

            {/* timer status */}

            <span
                className="text-xs font-medium"
                style={{ color: timerColor }}
            >
                {timeLeft <= 0
                    ? "Time's Up!"
                    : percentage <= 15
                    ? "Hurry Up!"
                    : percentage <= 35
                    ? "Time Running Out"
                    : "Time Remaining"}
            </span>

        </div>
    )
}

export default Timer