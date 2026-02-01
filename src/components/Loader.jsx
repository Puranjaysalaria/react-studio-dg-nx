import React, { useEffect, useState } from "react";
import { Html, useProgress } from "@react-three/drei";
import gsap from "gsap";
import "./Loader.css";

const Loader = ({ onLoadComplete }) => {
  const { progress, active } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [bootSequence, setBootSequence] = useState([]);

  const bootMessages = [
    "> INITIALIZING SYSTEMS...",
    "> LOADING 3D ASSETS...",
    "> COMPILING SHADERS...",
    "> LOADING TEXTURES...",
    "> INITIALIZING AUDIO ENGINE...",
    "> PREPARING SCENE...",
    "> CALIBRATING CAMERA...",
    "> SYSTEM READY",
  ];

  useEffect(() => {
    // Animate progress number
    gsap.to(
      { val: displayProgress },
      {
        val: progress,
        duration: 0.3,
        onUpdate: function () {
          setDisplayProgress(Math.floor(this.targets()[0].val));
        },
      },
    );

    // Add boot messages based on progress
    const messageIndex = Math.floor((progress / 100) * bootMessages.length);
    if (
      messageIndex > bootSequence.length &&
      messageIndex < bootMessages.length
    ) {
      setBootSequence((prev) => [...prev, bootMessages[messageIndex]]);
    }
  }, [progress]);

  useEffect(() => {
    if (progress === 100 && active === false) {
      setTimeout(() => {
        const loader = document.querySelector(".loader-container");
        gsap.to(loader, {
          opacity: 0,
          duration: 0.8,
          onComplete: () => {
            onLoadComplete?.();
          },
        });
      }, 500);
    }
  }, [progress, active, onLoadComplete]);

  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="loader-glitch-wrapper">
          <h1 className="loader-title" data-text="LOADING">
            LOADING
          </h1>
        </div>

        <div className="loader-progress-container">
          <div className="loader-progress-bar">
            <div
              className="loader-progress-fill"
              style={{ width: `${displayProgress}%` }}
            />
            <div
              className="loader-progress-glow"
              style={{ left: `${displayProgress}%` }}
            />
          </div>
          <div className="loader-percentage">{displayProgress}%</div>
        </div>

        <div className="loader-console">
          {bootSequence.map((msg, i) => (
            <div key={i} className="console-line">
              <span className="console-prompt">$</span>
              <span className="console-text">{msg}</span>
              {i === bootSequence.length - 1 && (
                <span className="console-cursor">_</span>
              )}
            </div>
          ))}
        </div>

        <div className="loader-grid" />
      </div>
    </div>
  );
};

export const LoaderHTML = () => {
  return (
    <Html center>
      <div className="loader-3d">
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
      </div>
    </Html>
  );
};

export default Loader;
