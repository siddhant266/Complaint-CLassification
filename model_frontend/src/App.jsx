import { useState } from "react";
import { predictComplaint } from "./api";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handlePredict = async () => {
    if (!text.trim()) return;

    setLoading(true);
    try {
      const res = await predictComplaint(text);

      const record = {
        text,
        department: res.department,
        time: new Date().toLocaleString(),
      };

      setResult(res.department);
      setHistory([record, ...history]);
      setText("");
    } catch (err) {
      alert("Error calling ML API");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-6">
      {/* Card */}
      <div className="max-w-xl mx-auto bg-slate-950 rounded-xl shadow-xl p-6">
        <h2 className="text-xl font-semibold text-center mb-4">
          MNGL Complaint Classifier
        </h2>

        <textarea
          rows={5}
          placeholder="Enter customer complaint..."
          className="w-full bg-slate-900 border border-slate-700 rounded-md p-3 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={handlePredict}
          disabled={loading}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 py-2 rounded-md text-sm font-medium"
        >
          {loading ? "Predicting..." : "Predict Department"}
        </button>

        {result && (
          <div className="mt-5 border border-slate-700 rounded-md p-4 text-center bg-slate-900">
            <p className="text-xs text-slate-400">
              Predicted Department
            </p>
            <h3 className="text-lg font-semibold mt-1 text-blue-400">
              {result}
            </h3>
          </div>
        )}
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="max-w-xl mx-auto mt-8">
          <h3 className="text-lg font-semibold mb-3">
            Prediction History
          </h3>

          <div className="space-y-3">
            {history.map((item, index) => (
              <div
                key={index}
                className="bg-slate-950 border border-slate-700 rounded-md p-4"
              >
                <p className="text-sm text-slate-300 mb-2">
                  {item.text}
                </p>
                <div className="flex justify-between text-xs text-slate-400">
                  <span className="text-blue-400">
                    {item.department}
                  </span>
                  <span>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
