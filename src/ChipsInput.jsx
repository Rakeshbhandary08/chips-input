import React, { useState } from "react";
import "./index.css";

const ChipsInput = () => {
  const [inputText, setInputText] = useState("");
  const [storeInput, setStoreInput] = useState([]);

  const handleEnterChange = (e) => {
    if (e.key === "Enter" && inputText.trim()) {
      console.log("Pressed Enter");
      setStoreInput((prev) => [...prev, inputText]);
      setInputText("");
    }
  };

 const handleDeleteChip = (index) => {
  setStoreInput((prev)=> prev.filter((_,i)=> i !== index))
};


  return (
    <div className="parent-container">
      <h2>Chips Input</h2>
      <input
        type="text"
        className="input"
        placeholder="Write a skill & Press Enter"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={(e) => handleEnterChange(e)}
      />
      {/* /** Here we show our input  */}
      <div className="input-div">
        {storeInput.map((put, index) => {
          return (
            <span className="input-span" key={index}>
              {put}
              <button className="btn-x" onClick={()=>handleDeleteChip(index)}>x </button>
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default ChipsInput;
