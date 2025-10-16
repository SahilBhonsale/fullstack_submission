import React, { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };
    const handleClear = () => {
        setInput("");
    }

  return (
    <div className="calculator">

      <input type="text" readOnly value={input} className="display" />

      <div className="grid">
        <div className="row">
          <button className="op" onClick={() => handleClick("/")}>/</button>
          <button className="op" onClick={() => handleClick("*")}>*</button>
          <button className="op" onClick={() => handleClick("+")}>+</button>
          <button className="op" onClick={() => handleClick("-")}>-</button>
          <button className="del" onClick={handleDelete}>del</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
        </div>

        <div className="row">
          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>
          <button className="equal" onClick={handleEqual}>=</button>
        </div>
        <div>
          <button className="clear" onClick={handleClear}>CLEAR</button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
