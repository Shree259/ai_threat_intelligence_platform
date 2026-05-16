import { useState } from "react";

import axios from "axios";

import {
  FaShieldAlt,
  FaUpload,
  FaExclamationTriangle,
  FaBug,
  FaCheckCircle,
  FaSkullCrossbones
} from "react-icons/fa";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function App() {

  const [file, setFile] = useState(null);

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const COLORS = [
    "#22c55e",
    "#eab308",
    "#ef4444"
  ];

  const handleUpload = async () => {

    if (!file) {

      alert("Please select a file");

      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      setLoading(true);

      const response = await axios.post(
        "https://ai-threat-intelligence-platform.onrender.com/scan-file",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

      if (error.response) {

        alert(
          JSON.stringify(error.response.data)
        );

      } else {

        alert(
          "Backend connection failed"
        );
      }

    } finally {

      setLoading(false);
    }
  };

  const chartData = [

    {
      name: "Benign",
      value:
        result?.ai_prediction === "BENIGN"
          ? 1
          : 0
    },

    {
      name: "Suspicious",
      value:
        result?.ai_prediction === "SUSPICIOUS"
          ? 1
          : 0
    },

    {
      name: "Malicious",
      value:
        result?.ai_prediction === "MALICIOUS"
          ? 1
          : 0
    }
  ];

  const analyticsData = [

    {
      name: "Entropy",
      value: result?.entropy || 0
    },

    {
      name: "File Size KB",
      value: result
        ? (
            result.file_size_bytes / 1024
          ).toFixed(2)
        : 0
    }
  ];

  return (

    <div className="min-h-screen bg-slate-950 text-white p-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex items-center gap-4 mb-10">

          <FaShieldAlt className="text-red-500 text-5xl" />

          <div>

            <h1 className="text-5xl font-bold">
              AI Threat Intelligence Platform
            </h1>

            <p className="text-slate-400 mt-2 text-lg">
              AI-powered cybersecurity
              file analysis & threat detection
            </p>

          </div>

        </div>

        {/* DASHBOARD GRID */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg">

            <div className="flex items-center gap-4">

              <FaBug className="text-yellow-400 text-4xl" />

              <div>

                <p className="text-slate-400">
                  Threat Status
                </p>

                <h2 className="text-2xl font-bold">
                  {result
                    ? result.ai_prediction
                    : "Waiting"}
                </h2>

              </div>

            </div>

          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg">

            <div className="flex items-center gap-4">

              <FaCheckCircle className="text-green-400 text-4xl" />

              <div>

                <p className="text-slate-400">
                  Entropy Score
                </p>

                <h2 className="text-2xl font-bold">
                  {result
                    ? result.entropy
                    : 0}
                </h2>

              </div>

            </div>

          </div>

          <div className="bg-slate-900 p-6 rounded-2xl shadow-lg">

            <div className="flex items-center gap-4">

              <FaSkullCrossbones className="text-red-500 text-4xl" />

              <div>

                <p className="text-slate-400">
                  PowerShell Detection
                </p>

                <h2 className="text-2xl font-bold">
                  {result?.powershell_detected
                    ? "YES"
                    : "NO"}
                </h2>

              </div>

            </div>

          </div>

        </div>

        {/* FILE UPLOAD */}

        <div className="bg-slate-900 p-8 rounded-2xl shadow-lg mb-10">

          <div className="border-2 border-dashed border-slate-700 rounded-xl p-10 text-center">

            <FaUpload className="text-6xl mx-auto mb-4 text-cyan-400" />

            <h2 className="text-3xl font-bold mb-4">
              Upload File For AI Scanning
            </h2>

            <input
              type="file"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              className="mb-6"
            />

            <br />

            <button
              onClick={handleUpload}
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-bold text-lg transition"
            >
              Scan File
            </button>

          </div>

        </div>

        {/* LOADING */}

        {loading && (

          <div className="text-center text-2xl mb-10">

            🔍 AI Engine Scanning File...

          </div>
        )}

        {/* SCAN RESULTS */}

        {result && (

          <>

            <div className="bg-slate-900 rounded-2xl p-8 mb-10">

              <div className="flex items-center gap-3 mb-6">

                <FaExclamationTriangle className="text-yellow-400 text-3xl" />

                <h2 className="text-3xl font-bold">
                  Scan Results
                </h2>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="bg-slate-800 p-6 rounded-xl">

                  <h3 className="text-slate-400">
                    Filename
                  </h3>

                  <p className="text-xl font-bold mt-2">
                    {result.filename}
                  </p>

                </div>

                <div className="bg-slate-800 p-6 rounded-xl">

                  <h3 className="text-slate-400">
                    Threat Level
                  </h3>

                  <p className="text-xl font-bold mt-2 text-red-400">
                    {result.ai_prediction}
                  </p>

                </div>

                <div className="bg-slate-800 p-6 rounded-xl">

                  <h3 className="text-slate-400">
                    Entropy
                  </h3>

                  <p className="text-xl font-bold mt-2">
                    {result.entropy}
                  </p>

                </div>

                <div className="bg-slate-800 p-6 rounded-xl">

                  <h3 className="text-slate-400">
                    File Size
                  </h3>

                  <p className="text-xl font-bold mt-2">
                    {(
                      result.file_size_bytes / 1024
                    ).toFixed(2)} KB
                  </p>

                </div>

              </div>

            </div>

            {/* ANALYTICS */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

              {/* PIE CHART */}

              <div className="bg-slate-900 p-8 rounded-2xl">

                <h2 className="text-3xl font-bold mb-8">
                  Threat Distribution
                </h2>

                <ResponsiveContainer
                  width="100%"
                  height={350}
                >

                  <PieChart>

                    <Pie
                      data={chartData}
                      dataKey="value"
                      outerRadius={120}
                      label
                    >

                      {chartData.map(
                        (entry, index) => (

                          <Cell
                            key={`cell-${index}`}
                            fill={
                              COLORS[index % COLORS.length]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip />

                  </PieChart>

                </ResponsiveContainer>

              </div>

              {/* BAR CHART */}

              <div className="bg-slate-900 p-8 rounded-2xl">

                <h2 className="text-3xl font-bold mb-8">
                  Threat Analytics
                </h2>

                <ResponsiveContainer
                  width="100%"
                  height={350}
                >

                  <BarChart
                    data={analyticsData}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="value" />

                  </BarChart>

                </ResponsiveContainer>

              </div>

            </div>

          </>
        )}

      </div>

    </div>
  );
}

export default App;