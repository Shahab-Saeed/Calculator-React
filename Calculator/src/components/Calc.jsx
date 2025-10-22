import React, { useState } from "react";
import "../components/Calc.css";

const Calc = () => {
  const [input, setInput] = useState("");

  // handle button clicks
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      const result = Function(`"use strict"; return (${input})`)();
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <input type="text" value={input} readOnly className="displ" />

        <div className="r1">
          <input type="button" value="AC" className="blue" onClick={handleClear} />
          <input type="button" value="DE" className="blue" onClick={handleDelete} />
          <input type="button" value="." className="blue" onClick={() => handleClick(".")} />
          <input type="button" value="/" className="blue" onClick={() => handleClick("/")} />
        </div>

        <div className="r2">
          <input type="button" value="7" onClick={() => handleClick("7")} />
          <input type="button" value="8" onClick={() => handleClick("8")} />
          <input type="button" value="9" onClick={() => handleClick("9")} />
          <input type="button" value="*" className="blue" onClick={() => handleClick("*")} />
        </div>

        <div className="r3">
          <input type="button" value="4" onClick={() => handleClick("4")} />
          <input type="button" value="5" onClick={() => handleClick("5")} />
          <input type="button" value="6" onClick={() => handleClick("6")} />
          <input type="button" value="-" className="blue" onClick={() => handleClick("-")} />
        </div>

        <div className="r4">
          <input type="button" value="1" onClick={() => handleClick("1")} />
          <input type="button" value="2" onClick={() => handleClick("2")} />
          <input type="button" value="3" onClick={() => handleClick("3")} />
          <input type="button" value="+" className="blue" onClick={() => handleClick("+")} />
        </div>

        <div className="r5">
          <input type="button" value="00" onClick={() => handleClick("00")} />
          <input type="button" value="0" onClick={() => handleClick("0")} />
          <input type="button" value="=" className="blue equal" onClick={handleEqual} />
        </div>
      </div>
    </div>
  );
};

export default Calc;
