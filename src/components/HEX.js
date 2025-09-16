// src/HEX.js
import React, { useState, useEffect, useRef } from "react";
import "../App.css";

const HEX = () => {
  const [red, setRed] = useState(100);
  const [green, setGreen] = useState(150);
  const [blue, setBlue] = useState(200);
  const [showPopup, setShowPopup] = useState(false);

  const colorDisplayRef = useRef(null);
  const copyButtonRef = useRef(null);

  // Convert RGB → HEX
  const componentToHex = (c) => {
    const hex = parseInt(c).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };

  const rgbToHex = (r, g, b) => {
    return `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;
  };

  const hexColor = rgbToHex(red, green, blue);

  useEffect(() => {
    if (colorDisplayRef.current) {
      colorDisplayRef.current.style.backgroundColor = hexColor;
    }
  }, [hexColor]);

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(hexColor)
      .then(() => {
        setShowPopup(true);
        setTimeout(() => setShowPopup(false), 2000);
      })
      .catch((err) => {
        console.error("Unable to copy the data", err);
      });
  };

  return (
    <div className="container">
      <h1>HEX Color Picker</h1>
      <div className="color-display" ref={colorDisplayRef}></div>

      <div className="controls">
        <div className="control">
          <label htmlFor="red">Red:</label>
          <div className="slider-container">
            <input
              type="range"
              id="red"
              min="0"
              max="255"
              value={red}
              onChange={(e) => setRed(e.target.value)}
            />
            <span>{red}</span>
          </div>
        </div>

        <div className="control">
          <label htmlFor="green">Green:</label>
          <div className="slider-container">
            <input
              type="range"
              id="green"
              min="0"
              max="255"
              value={green}
              onChange={(e) => setGreen(e.target.value)}
            />
            <span>{green}</span>
          </div>
        </div>

        <div className="control">
          <label htmlFor="blue">Blue:</label>
          <div className="slider-container">
            <input
              type="range"
              id="blue"
              min="0"
              max="255"
              value={blue}
              onChange={(e) => setBlue(e.target.value)}
            />
            <span>{blue}</span>
          </div>
        </div>
      </div>

      <div style={{ position: "relative", display: "inline-block" }}>
        <button id="copyButton" onClick={copyToClipboard} ref={copyButtonRef}>
          Copy HEX
        </button>

        {showPopup && <div className="popup">Copied!</div>}
      </div>
    </div>
  );
};

export default HEX;
