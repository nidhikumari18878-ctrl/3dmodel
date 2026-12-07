

import { useState, useEffect } from "react";
import Scene from "./components/Scene";
import "./App.css";

const shapes = [
  "sphere",
  "cube",
  "torus",
  "icosahedron",
  "octahedron",
  "obj",
];

const colors = [
  "#8b5cf6",
  "#00aaff",
  "#ff0000",
  "#00ff00",
  "#ffd700",
  "#ff69b4",
];

function App() {
  // Shape and appearance
  const [selectedShape, setSelectedShape] = useState("sphere");
  const [color, setColor] = useState("#8b5cf6");
  const [speed, setSpeed] = useState(0.5);

  // Existing effects
  const [wireframe, setWireframe] = useState(false);
  const [glow, setGlow] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [organic, setOrganic] = useState(false);

  // New Morphing Engine states
  const [morphing, setMorphing] = useState(false);
  const [morphIntensity, setMorphIntensity] = useState(50);
  const [morphSpeed, setMorphSpeed] = useState(1);
  const [label, setLabel] = useState("Miss_Dubey_love_you");

  // Automatic color changing
  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % colors.length;
      setColor(colors[index]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="app">

      <header className="topbar">
        <h1>3D Visualizer Studio</h1>
        <span className="status">● SYSTEM ONLINE</span>
      </header>

      <section className="scene-container">
        <Scene
          selectedShape={selectedShape}
          color={color}
          speed={speed}
          wireframe={wireframe}
          glow={glow}
          pulse={pulse}
          organic={organic}
          morphing={morphing}
          morphIntensity={morphIntensity}
          morphSpeed={morphSpeed}
          label={label}
        />
      </section>

      <section className="controls">
      <div className="control-group">
        <h3>Shape Text</h3>

       <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Write on shape..."
        />
      </div>
        <div className="control-group">
          <h3>Choose Shape</h3>

          <div className="shape-buttons">
            {shapes.map((shape) => (
              <button
                key={shape}
                className={selectedShape === shape ? "active" : ""}
                onClick={() => setSelectedShape(shape)}
              >
                {shape}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <h3>Color</h3>

          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>

        <div className="control-group">
          <h3>Rotation Speed: {speed.toFixed(1)}</h3>

          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <h3>Effects</h3>

          <div className="effect-buttons">

            <button
              className={wireframe ? "active" : ""}
              onClick={() => setWireframe(!wireframe)}
            >
              Wireframe
            </button>

            <button
              className={glow ? "active" : ""}
              onClick={() => setGlow(!glow)}
            >
              Glow
            </button>

            <button
              className={pulse ? "active" : ""}
              onClick={() => setPulse(!pulse)}
            >
              Pulse
            </button>

            <button
              className={organic ? "active" : ""}
              onClick={() => setOrganic(!organic)}
            >
              Organic
            </button>

            <button
              className={morphing ? "active" : ""}
              onClick={() => setMorphing(!morphing)}
            >
              {morphing ? "Morphing ON" : "Morphing OFF"}
            </button>

          </div>
        </div>

        <div className="control-group">
          <h3>Morphing Intensity: {morphIntensity}%</h3>

          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={morphIntensity}
            onChange={(e) =>
              setMorphIntensity(Number(e.target.value))
            }
          />
        </div>

        <div className="control-group">
          <h3>Morphing Speed: {morphSpeed.toFixed(1)}</h3>

          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={morphSpeed}
            onChange={(e) =>
              setMorphSpeed(Number(e.target.value))
            }
          />
        </div>

      </section>

      <footer>Drag to rotate · Scroll to zoom</footer>

    </main>
  );
}

export default App;
