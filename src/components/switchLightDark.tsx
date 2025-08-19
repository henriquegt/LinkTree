import React from "react";

type SwitchLightDarkProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};

const SwitchLightDark: React.FC<SwitchLightDarkProps> = ({ checked, onChange }) => {
  return (
    <label
      className="switch"
      style={{
        position: "relative",
        display: "inline-block",
        width: "60px",
        height: "34px"
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{
          opacity: 0,
          width: 0,
          height: 0
        }}
      />
      <div
        className="slider round"
        style={{
          position: "absolute",
          cursor: "pointer",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: checked ? "black" : "#2196f3",
          borderRadius: "34px",
          transition: "0.4s",
          overflow: "hidden",
          zIndex: 0
        }}
      >
        <div
          className="sun-moon"
          style={{
            position: "absolute",
            height: "26px",
            width: "26px",
            left: "4px",
            bottom: "4px",
            backgroundColor: checked ? "white" : "yellow",
            borderRadius: "50%",
            transition: "0.4s",
            transform: checked ? "translateX(26px)" : "translateX(0)",
          }}
        >
          {/* Lua */}
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "10px",
              top: "3px",
              width: "6px",
              height: "6px",
              zIndex: 4,
              opacity: checked ? 1 : 0,
              fill: "gray",
              transition: "0.4s"
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "2px",
              top: "10px",
              width: "10px",
              height: "10px",
              zIndex: 4,
              opacity: checked ? 1 : 0,
              fill: "gray",
              transition: "0.4s"
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "16px",
              top: "18px",
              width: "3px",
              height: "3px",
              zIndex: 4,
              opacity: checked ? 1 : 0,
              fill: "gray",
              transition: "0.4s"
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>

          {/* Raios de luz */}
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "-8px",
              top: "-8px",
              width: "43px",
              height: "43px",
              zIndex: -1,
              fill: "white",
              opacity: 0.1
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "-50%",
              top: "-50%",
              width: "55px",
              height: "55px",
              zIndex: -1,
              fill: "white",
              opacity: 0.1
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "-18px",
              top: "-18px",
              width: "60px",
              height: "60px",
              zIndex: -1,
              fill: "white",
              opacity: 0.1
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>

          {/* Nuvens */}
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "30px",
              top: "15px",
              width: "40px",
              fill: "#ccc",
              animation: "cloud-move 6s infinite",
              animationDelay: "1s"
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>
          <svg
            viewBox="0 0 100 100"
            style={{
              position: "absolute",
              left: "36px",
              top: "18px",
              width: "40px",
              fill: "#eee",
              animation: "cloud-move 6s infinite"
            }}
          >
            <circle cx="50" cy="50" r="50" />
          </svg>
        </div>

        {/* Estrelas */}
        <div
          style={{
            transform: checked ? "translateY(0)" : "translateY(-32px)",
            opacity: checked ? 1 : 0,
            transition: "0.4s",
            position: "absolute",
            width: "100%",
            height: "100%"
          }}
        >
          <svg
            viewBox="0 0 20 20"
            style={{
              position: "absolute",
              width: "20px",
              top: "2px",
              left: "3px",
              fill: "white",
              animation: "star-twinkle 2s infinite",
              animationDelay: "0.3s"
            }}
          >
            <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
          </svg>
        </div>
      </div>

      <style>
        {`
          @keyframes cloud-move { 0%{transform:translateX(0);} 40%{transform:translateX(4px);} 80%{transform:translateX(-4px);} 100%{transform:translateX(0);} }
          @keyframes star-twinkle { 0%{transform:scale(1);} 40%{transform:scale(1.2);} 80%{transform:scale(0.8);} 100%{transform:scale(1);} }
        `}
      </style>
    </label>
  );
};

export default SwitchLightDark;
