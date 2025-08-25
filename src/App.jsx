import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [numAllowed, setNumAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 25);
    window.navigator.clipboard.writeText(password);

    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 px-4">
      <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-xl p-6 text-gray-200">
        <h1 className="text-2xl font-bold text-center mb-6 text-orange-400">
          🔐 Password Generator
        </h1>

        {/* Password Display */}
        <div className="flex items-center bg-gray-900 rounded-lg overflow-hidden border border-gray-700 mb-5">
          <input
            type="text"
            value={password}
            className="bg-gray-900 text-gray-100 w-full px-4 py-3 outline-none font-mono text-lg"
            placeholder="Generated Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-green-600 hover:bg-green-500 transition px-4 py-3 flex items-center gap-1 text-white"
          >
            {copied ? "✅ Copied" : "📋 Copy"}
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          {/* Length Control */}
          <div className="flex items-center justify-between">
            <label className="font-medium">Length: {length}</label>
            <input
              type="range"
              min={8}
              max={25}
              value={length}
              className="w-2/3 accent-orange-400 cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Options */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={numAllowed}
                onChange={() => setNumAllowed((prev) => !prev)}
                className="accent-orange-400 w-4 h-4"
              />
              Include Numbers
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
                className="accent-orange-400 w-4 h-4"
              />
              Include Symbols
            </label>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={passwordGenerator}
          className="w-full mt-6 bg-orange-500 hover:bg-orange-400 text-white py-3 rounded-xl font-semibold transition transform hover:scale-[1.02] active:scale-95"
        >
          Generate New Password
        </button>
      </div>
    </div>
  );
}

export default App;
