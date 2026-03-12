import React, { useState } from "react";


export default function App() {
  const [scoreValue, setScoreValue] = useState(0);

  const getScoreBarStyle = () => {
    // 1- Compute width
    const scoreWidth = `${scoreValue * 10}%`;
    

    

    // 2- Compute color (optional)
    let scoreColor;

    if (scoreValue >= 0 && scoreValue <= 3) {
      scoreColor = '#f3bc47';
    } else if (scoreValue >= 4 && scoreValue <= 6) {
      scoreColor = '#a6c34c';
    } else if (scoreValue >= 7 && scoreValue <= 10) {
      scoreColor = '#8bc34a';
    }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input type="number"
          min="0" max="10"
          value={scoreValue}
          onChange={(e) => setScoreValue(Number(e.target.value))}></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}
