/**
 * ================================================================
 * Spam Classifier Frontend + Personal Portfolio
 * Author: Nikhil Tyagi
 * 
 * ⚠️ Disclaimer:
 * This project is created solely for EDUCATIONAL and DEMONSTRATION 
 * purposes. It is NOT intended for commercial use. 
 * No copyright infringement is intended or claimed. 
 * ================================================================
 */

import { useState, useEffect } from "react";
import axios from "axios";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ArrowPathIcon,
  DocumentArrowDownIcon,
  CpuChipIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";

const API_BASE = "http://localhost:8000"; // backend URL

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);

  // Fetch logs
  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${API_BASE}/logs?limit=10`);
      setLogs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const classify = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/classify`, { text });
      setResult(res.data);
      fetchLogs();
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const submitCorrection = async (id, correct_label) => {
    try {
      await axios.post(`${API_BASE}/correct`, { id, correct_label });
      fetchLogs();
    } catch (err) {
      console.error(err);
    }
  };

  const triggerRetrain = async () => {
    try {
      const res = await axios.post(`${API_BASE}/trigger_retrain`, {});
      alert("Retrain started (PID: " + res.data.pid + ")");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ================= NAVBAR ================= */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-blue-700">Nikhil Tyagi</h1>
          <div className="space-x-6">
            <a href="#about" className="text-gray-700 hover:text-blue-600">About</a>
            <a href="#project" className="text-gray-700 hover:text-blue-600">Project</a>
            <a href="#demo" className="text-gray-700 hover:text-blue-600">Demo</a>
            <a href="#resume" className="text-gray-700 hover:text-blue-600">Resume</a>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">AI Engineer & LLM Enthusiast</h2>
        <p className="text-xl max-w-2xl mx-auto">
          Building AI-powered solutions at the intersection of 
          <strong> Machine Learning, Large Language Models, and Predictive Systems</strong>.
        </p>
        <a
          href="#resume"
          className="mt-6 inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Download Resume
        </a>
      </header>

      {/* ================= ABOUT ================= */}
      <section id="about" className="max-w-5xl mx-auto p-10 bg-white shadow-md rounded-xl my-10">
        <h2 className="text-3xl font-bold text-blue-700 mb-4 flex items-center">
          <AcademicCapIcon className="h-8 w-8 mr-2" /> About Me
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          Hi, I’m <strong>Nikhil Tyagi</strong>, a Machine Learning & Power Electronics Engineer.  
          My expertise lies in <strong>AI/LLMs, predictive modeling, and applied deep learning</strong>.  
          I love designing feedback-driven AI systems that continually improve over time.
        </p>
      </section>

      {/* ================= PROJECT DETAILS ================= */}
      <section id="project" className="max-w-5xl mx-auto p-10 bg-white shadow-md rounded-xl my-10">
        <h2 className="text-3xl font-bold text-purple-700 mb-4 flex items-center">
          <CpuChipIcon className="h-8 w-8 mr-2" /> Project: Spam Classifier
        </h2>
        <p className="text-gray-700 text-lg">
          This project demonstrates a <strong>GPT-inspired spam classifier</strong>, 
          fine-tuned on SMS data, served via a <strong>Node.js + MongoDB backend</strong> 
          and interactive React frontend.
        </p>
        <ul className="list-disc ml-6 text-gray-700 mt-4 space-y-2">
          <li>⚡ Real-time text classification with ONNX Runtime</li>
          <li>⚡ Logs predictions + user corrections into MongoDB</li>
          <li>⚡ Supports continual retraining with feedback loop</li>
          <li>⚡ Full-stack deployment (Node.js + React + Tailwind)</li>
        </ul>
        <p className="mt-4 text-gray-700">
          <strong>Future Scope:</strong>  
          Scaling into <em>phishing detection</em>, <em>fraud prevention</em>, 
          and feedback-driven <strong>LLM fine-tuning pipelines</strong>.
        </p>
      </section>

      {/* ================= DEMO CLASSIFIER ================= */}
      <section id="demo" className="max-w-5xl mx-auto p-10 bg-white shadow-md rounded-xl my-10">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">📨 Try the Demo</h2>
        <textarea
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          rows="3"
          placeholder="Enter a message to classify..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={classify}
          disabled={loading || !text}
          className="mt-3 px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Classifying..." : "Classify"}
        </button>

        {result && (
          <div className="mt-4 flex items-center space-x-2">
            {result.label === "spam" ? (
              <ExclamationCircleIcon className="h-6 w-6 text-red-500" />
            ) : (
              <CheckCircleIcon className="h-6 w-6 text-green-500" />
            )}
            <p className="text-lg">
              Prediction:{" "}
              <span
                className={
                  result.label === "spam" ? "text-red-600" : "text-green-600"
                }
              >
                {result.label.toUpperCase()}
              </span>
            </p>
          </div>
        )}
      </section>

      {/* ================= LOGS ================= */}
      <section className="max-w-6xl mx-auto p-10 bg-white shadow-md rounded-xl my-10">
        <h2 className="text-xl font-semibold mb-4">📊 Recent Logs</h2>
        <table className="w-full text-left border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">Text</th>
              <th className="p-2">Predicted</th>
              <th className="p-2">Corrected</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id} className="border-t">
                <td className="p-2">
                  {log.text.length > 60 ? log.text.slice(0, 60) + "..." : log.text}
                </td>
                <td className="p-2">{log.predicted}</td>
                <td className="p-2">{log.corrected || "-"}</td>
                <td className="p-2">
                  {!log.corrected && (
                    <>
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded mr-2"
                        onClick={() => submitCorrection(log._id, "spam")}
                      >
                        Mark Spam
                      </button>
                      <button
                        className="px-2 py-1 bg-green-500 text-white rounded"
                        onClick={() => submitCorrection(log._id, "not spam")}
                      >
                        Mark Not Spam
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 text-right">
          <button
            onClick={triggerRetrain}
            className="px-5 py-2 bg-purple-600 text-white rounded-lg flex items-center space-x-2 hover:bg-purple-700"
          >
            <ArrowPathIcon className="h-5 w-5" />
            <span>Trigger Retrain</span>
          </button>
        </div>
      </section>

      {/* ================= RESUME DOWNLOAD ================= */}
      <section id="resume" className="bg-gray-100 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">📄 Resume</h2>
        <a
          href="/Resume.pdf"
          download="Nikhil_Tyagi_Resume.pdf"
          className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
          Download Resume
        </a>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center mt-auto">
        <p>
          © {new Date().getFullYear()} Nikhil Tyagi — Built with ❤️ using React, Tailwind, Node.js & ONNX
        </p>
      </footer>
    </div>
  );
}

export default App;
