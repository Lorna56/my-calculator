import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Handlers
  const appendValue = (value) => setInput((prev) => prev + value);
  const clearInput = () => setInput("");
  const deleteLast = () => setInput((prev) => prev.slice(0, -1));
  const toggleSign = () => {
    if (!input) return;
    if (input.startsWith("-")) setInput(input.slice(1));
    else setInput("-" + input);
  };
  const percentage = () => {
    try {
      setInput((eval(input) / 100).toString());
    } catch {
      setInput("Error");
    }
  };
  const calculate = () => {
    try {
      const result = eval(input).toString();
      setHistory([{ expression: input, result }, ...history]);
      setInput(result);
    } catch {
      setInput("Error");
    }
  };

  // Update button label dynamically
  const getClearLabel = () => (input ? "✕" : "A/C");

  const buttons = [
    { label: getClearLabel(), action: input ? deleteLast : clearInput, type: "important" },
    { label: "+/-", action: toggleSign, type: "secondary" },
    { label: "%", action: percentage, type: "secondary" },
    { label: "÷", action: () => appendValue("/"), type: "important" },
    { label: "7", action: () => appendValue("7"), type: "number" },
    { label: "8", action: () => appendValue("8"), type: "number" },
    { label: "9", action: () => appendValue("9"), type: "number" },
    { label: "×", action: () => appendValue("*"), type: "important" },
    { label: "4", action: () => appendValue("4"), type: "number" },
    { label: "5", action: () => appendValue("5"), type: "number" },
    { label: "6", action: () => appendValue("6"), type: "number" },
    { label: "−", action: () => appendValue("-"), type: "important" },
    { label: "1", action: () => appendValue("1"), type: "number" },
    { label: "2", action: () => appendValue("2"), type: "number" },
    { label: "3", action: () => appendValue("3"), type: "number" },
    { label: "+", action: () => appendValue("+"), type: "important" },
    { label: "0", action: () => appendValue("0"), type: "number", className: "col-span-2" },
    { label: ".", action: () => appendValue("."), type: "number" },
    { label: "=", action: calculate, type: "important" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="bg-black rounded-3xl shadow-2xl w-96 flex flex-col overflow-hidden">
        {/* Hamburger Menu & Title ABOVE input */}
        <div className="flex justify-between items-center bg-black px-6 py-2 mt-8">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="flex flex-col justify-between h-6 w-6"
          >
            <span className="block h-1 w-full bg-white rounded"></span>
            <span className="block h-1 w-full bg-white rounded"></span>
            <span className="block h-1 w-full bg-white rounded"></span>
          </button>
          <span className="text-white text-lg font-semibold">Calculator</span>
          <div className="w-6"></div>
        </div>

        {/* Input Display BELOW menu */}
        <div className="text-white text-5xl font-mono h-28 flex items-end justify-end p-6">
          {input || "0"}
        </div>

        {/* History Panel */}
        {showHistory && (
          <div className="bg-gray-800 text-white p-4 max-h-64 overflow-y-auto">
            {history.length === 0 ? (
              <p className="text-gray-400 italic text-sm">No calculations yet</p>
            ) : (
              history.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm py-1 border-b border-gray-700">
                  <span>{item.expression}</span>
                  <span>= {item.result}</span>
                </div>
              ))
            )}
          </div>
        )}

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-0">
          {buttons.map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.action}
              className={`p-6 text-2xl font-bold border border-black transition
                ${
                  btn.type === "important"
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : btn.type === "secondary"
                    ? "bg-gray-700 hover:bg-gray-600 text-white"
                    : "bg-black hover:bg-gray-900 text-white"
                } ${btn.className || ""}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
