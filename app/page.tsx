"use client";

import { useState } from "react";
import { uploadFile, askQuestion } from "./actions";

export default function Page() {
  const [file, setFile] = useState<File | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setUploadStatus("Uploading...");
    const formData = new FormData();
    formData.append("file", file);

    const result = await uploadFile(formData);
    if (result.success) {
      setUploadStatus("File uploaded successfully!");
      setFile(null);
    } else {
      setUploadStatus(`Error: ${result.error}`);
    }
    setLoading(false);
  };

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");
    const result = await askQuestion(question);
    if (result.success) {
      setAnswer(result.answer || "");
    } else {
      setAnswer(`Error: ${result.error}`);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">RAG File Search</h1>

      <div className="space-y-8">
        {/* File Upload Section */}
        <div className="border p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Upload File</h2>
          <form onSubmit={handleFileUpload} className="space-y-4">
            <input
              type="file"
              accept=".pdf,.txt"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!file || loading}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Upload
            </button>
            {uploadStatus && (
              <p className={`text-sm ${uploadStatus.includes("Error") ? "text-red-600" : "text-green-600"}`}>
                {uploadStatus}
              </p>
            )}
          </form>
        </div>

        {/* Question Section */}
        <div className="border p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Ask a Question</h2>
          <form onSubmit={handleAskQuestion} className="space-y-4">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question about your uploaded file..."
              className="w-full p-3 border rounded-lg resize-none"
              rows={3}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Ask
            </button>
          </form>

          {answer && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-black">
              <h3 className="font-semibold mb-2">Answer:</h3>
              <p className="whitespace-pre-wrap">{answer}</p>
            </div>
          )}

          {loading && <p className="mt-4 text-gray-600">Processing...</p>}
        </div>
      </div>
    </div>
  );
}
