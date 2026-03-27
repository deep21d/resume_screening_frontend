import React, { useState } from "react";

const ResumeUpload = ({ setResult }) => {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !jdText) {
      setMessage("Please provide both resume and job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("jd_text", jdText);

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
        setMessage("");
      } else {
        setMessage("Upload failed");
      }
    } catch {
      setMessage("Error uploading file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {loading && (
        <div style={styles.overlay}>
          <div style={styles.loaderBox}>
            <div style={styles.spinner}></div>
            <p style={styles.loaderText}>Evaluating...</p>
          </div>
        </div>
      )}

      <div style={styles.card}>
        <h1 style={styles.heading}>Resume Analyzer</h1>
        <p style={styles.subheading}>
          Upload your resume and job description to evaluate candidate fit
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            style={styles.input}
          />

          <textarea
            placeholder="Paste Job Description..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            style={styles.textarea}
          />

          <button style={styles.button}>Evaluate</button>
        </form>

        {message && <p style={styles.error}>{message}</p>}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    background: "#0f172a",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#111827",
    padding: "30px",
    borderRadius: "16px",
    width: "420px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
  },
  heading: {
    color: "#f9fafb",
    fontSize: "24px",
    marginBottom: "5px",
  },
  subheading: {
    color: "#9ca3af",
    fontSize: "14px",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    marginBottom: "12px",
    color: "#fff",
  },
  textarea: {
    width: "100%",
    height: "120px",
    background: "#1f2933",
    border: "1px solid #374151",
    borderRadius: "8px",
    color: "#fff",
    padding: "10px",
    marginBottom: "12px",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#6366f1",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "#ef4444",
    marginTop: "10px",
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(15,23,42,0.9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  loaderBox: {
    textAlign: "center",
  },
  spinner: {
    width: "45px",
    height: "45px",
    border: "5px solid #374151",
    borderTop: "5px solid #6366f1",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    margin: "auto",
  },
  loaderText: {
    marginTop: "10px",
    color: "#e5e7eb",
  },
};

export default ResumeUpload;