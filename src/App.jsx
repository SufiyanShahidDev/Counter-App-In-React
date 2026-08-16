import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-md">

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

          {/* Header */}
          <div className="bg-blue-600 px-8 py-7 text-center">
            <h1 className="text-2xl font-bold text-white">
              Counter App
            </h1>

            <p className="text-blue-100 text-sm mt-2">
              A simple and professional React counter
            </p>
          </div>

          {/* main section */}
          <div className="px-8 py-9">

            {/* count styling */}
            <div className="text-center mb-8">

              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">
                Current Count
              </p>

              <div className="flex items-center justify-center">
                <div className="w-40 h-40 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                  <span className="text-6xl font-bold text-slate-800">
                    {count}
                  </span>
                </div>
              </div>

            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-4">

              <button
                onClick={decrease}
                className="h-12 rounded-xl bg-slate-800 text-white font-semibold text-base hover:bg-slate-700 active:scale-95 transition"
              >
                − Decrease
              </button>

              <button
                onClick={increase}
                className="h-12 rounded-xl bg-blue-600 text-white font-semibold text-base hover:bg-blue-700 active:scale-95 transition"
              >
                + Increase
              </button>

            </div>

            {/* Reset Button */}
            <button
              onClick={reset}
              className="w-full h-12 mt-4 rounded-xl border-2 border-slate-200 bg-neutral-250 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 active:scale-95 transition"
            >
              Reset Counter
            </button>

          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 px-8 py-5 text-center">
            <p className="text-sm text-slate-500">
              This Project is made by Sufiyan Shahid Dev
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;