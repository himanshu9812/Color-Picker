import React, { useState, useEffect, useRef } from "react";
import "../App.css";

const HSL = () => {
  const [hue, setHue] = useState(100);
  const [saturation, setSaturation] = useState(50);
  const [lightness, setLightness] = useState(45);
  const [showPopup, setShowPopup] = useState(false);

  const colorDisplayRef = useRef(null);
  const copyButtonRef = useRef(null);

  const hslColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

  useEffect(() => {
    if (colorDisplayRef.current) {
      colorDisplayRef.current.style.backgroundColor = hslColor;
    }
  }, [hue, saturation, lightness]);

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(hslColor)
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
      <h1>HSL Color Picker</h1>
      <div className="color-display" ref={colorDisplayRef}></div>

      <div className="controls">
        <div className="control">
          <label htmlFor="hue">Hue:</label>
          <div className="slider-container">
            <input
              type="range"
              id="hue"
              min="0"
              max="360"
              value={hue}
              onChange={(e) => setHue(e.target.value)}
            />
            <span>{hue}</span>
          </div>
        </div>

        <div className="control">
          <label htmlFor="saturation">Saturation:</label>
          <div className="slider-container">
            <input
              type="range"
              id="saturation"
              min="0"
              max="100"
              value={saturation}
              onChange={(e) => setSaturation(e.target.value)}
            />
            <span>{saturation}</span>
          </div>
        </div>

        <div className="control">
          <label htmlFor="lightness">Lightness:</label>
          <div className="slider-container">
            <input
              type="range"
              id="lightness"
              min="0"
              max="100"
              value={lightness}
              onChange={(e) => setLightness(e.target.value)}
            />
            <span>{lightness}</span>
          </div>
        </div>
      </div>

      <div style={{ position: "relative", display: "inline-block" }}>
        <button id="copyButton" onClick={copyToClipboard} ref={copyButtonRef}>
          Copy Color
        </button>

        {showPopup && <div className="popup">Copied!</div>}
      </div>
    </div>
  );
};

export default HSL;
