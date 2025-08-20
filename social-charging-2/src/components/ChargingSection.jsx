import React, { useState } from "react";
import chargingImage from "../assets/charging-station.png";

const ChargingSection = () => {
  const [catFacts, setCatFacts] = useState([]);
  const [isActive, setIsActive] = useState(false);

  const fetchCatFacts = () => {
    fetch("https://catfact.ninja/facts?limit=5")
      .then((res) => res.json())
      .then((data) => {
        setCatFacts(data.data);
        setIsActive(true); // Mark button as active
      })
      .catch((err) => console.error("Failed to fetch cat facts:", err));
  };

  return (
    <div>
      {/* Charging Section */}
      <div className="charging-section">
        <div className="card-container">
          <div className="left-content">
            <h2>3600+</h2>
            <h5>Fast Charging Points</h5>
            <p>
              Experience what fast truly is when you plug in at one of VIDA's
              Fast Charging stations. Experience what fast truly is when you
              plug in at one of VIDA's Fast Charging stations.
            </p>
            <div className="buttons">
              <button className="black-btn">Explore Charging</button>
              <button className="link-btn">
                Explore Service Stations →
              </button>
            </div>
          </div>
          <div className="right-content">
            <img
              src={chargingImage}
              alt="Charging Station"
              className="charging-img"
            />
          </div>
        </div>
      </div>

      {/* Button to fetch API data */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          className={`black-btn ${isActive ? "active" : ""}`}
          onClick={fetchCatFacts}
        >
          Show Fun Cat Facts 😺
        </button>
      </div>

      {/* Cat Facts Section */}
      {isActive && (
        <div className="cat-facts-section">
          <h2>😺 Fun Cat Facts</h2>
          <ul>
            {catFacts.map((factItem, index) => (
              <li key={index} className="fact-item">
                <strong>Fact:</strong> {factItem.fact} <br />
                <strong>Length:</strong> {factItem.length}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ChargingSection;
