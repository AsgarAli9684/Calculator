import "./App.css";
import Buttons from "./Components/Buttons";
import Display from "./Components/Display";
import AppName from "./Components/AppName";
import { useState,useEffect } from "react";


const isValidKey = (key) => {
  return [
    "0","1","2","3","4","5","6","7","8","9",
    "+","-","*","/","%",".",
    "Enter","Backspace","Escape"
  ].includes(key);
};


const mapKeyToButton = (key) => {
  if (!isNaN(key)) return { label: key, type: "number" };

  if (["+", "-", "*", "/", "%"].includes(key)) {
    return { label: key, type: "operator" };
  }

  if (key === "Enter") return { label: "=", type: "action" };
  if (key === "Backspace") return { label: "DEL", type: "action" };
  if (key === "Escape") return { label: "C", type: "action" };
  if (key === ".") return { label: ".", type: "number" };
};

const App = () => {
  const [Value, setValue] = useState("");
  const handleOnClick = (btn) => {
    
    const { label, type } = btn;
    switch (type) {
      case "number":
        setValue((pre) => pre + label);
        break;
      case "operator":
        setValue((pre) => pre + label);
        break;
      case "action":
        if (label === "C") {
          setValue("");
        } else if (label === "DEL") {
          setValue((pre) => pre.slice(0, -1));
        } else if (label === "=") {
          try {
            const formatted = Value.replace(/÷/g, "/").replace(/×/g, "*");

            const result = eval(formatted);

            setValue(result !== undefined ? result.toString() : "");
          } catch {
            setValue("Error");
          }
        }
    }
  };

  useEffect(() => {
  const handleKeyDown = (e) => {
    const key = e.key;

    if (!isValidKey(key)) return;

    if (key === "Enter") e.preventDefault();

    const btn = mapKeyToButton(key);

    if (!btn) return;

    handleOnClick(btn);
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => window.removeEventListener("keydown", handleKeyDown);
}, [Value]);
  return (
    <div className="container d-flex flex-column align-items-center">
      <AppName />
      <Display value={Value} />
      <Buttons handleOnClick={handleOnClick} />
    </div>
  );
};

export default App;
