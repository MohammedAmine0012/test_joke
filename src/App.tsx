import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

function App() {
  const [countdown, setCountdown] = useState(10);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowWarning(true);
    }
  }, [countdown]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-black border-4 border-red-600 rounded-lg p-8 shadow-2xl animate-pulse">
          <div className="flex items-center justify-center mb-6">
            <AlertCircle className="w-20 h-20 text-red-500" />
          </div>

          <h1 className="text-4xl font-bold text-red-500 text-center mb-4 uppercase tracking-wider">
            ⚠️ SYSTEM ALERT ⚠️
          </h1>

          <div className="bg-red-950 border-2 border-red-600 rounded p-6 mb-6">
            <p className="text-red-300 text-lg text-center mb-4 font-mono">
              CRITICAL ERROR DETECTED
            </p>
            <p className="text-white text-center mb-2">
              Virus detected on your device!
            </p>
            <p className="text-gray-300 text-sm text-center mb-4">
              Your files will be deleted in:
            </p>

            <div className="text-center">
              <div className="text-6xl font-bold text-red-500 mb-2">
                {countdown}
              </div>
              <p className="text-gray-400 text-sm">seconds</p>
            </div>
          </div>

          {showWarning && (
            <div className="text-center space-y-4 animate-bounce">
              <p className="text-3xl font-bold text-white">
                😂 JUST KIDDING! 😂
              </p>
              <p className="text-gray-300">
                You've been pranked! Your computer is totally fine.
              </p>
              <button
                onClick={() => {
                  setCountdown(10);
                  setShowWarning(false);
                }}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition-colors"
              >
                Restart Prank
              </button>
            </div>
          )}

          {!showWarning && (
            <div className="flex justify-center gap-4">
              <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition-colors cursor-not-allowed opacity-50">
                Cancel (Disabled)
              </button>
              <button className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded transition-colors cursor-not-allowed opacity-50">
                Stop (Disabled)
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-sm mt-4">
          * This is a harmless prank page. No actual threats exist.
        </p>
      </div>
    </div>
  );
}

export default App;
