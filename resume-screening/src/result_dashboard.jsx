import React from "react";

const ResultDashboard = ({ data }) => {
  if (!data) return null;

  const { jd_structured, evaluation } = data;

  const getColor = (score) => {
    if (score >= 80) return "#22c55e";
    if (score >= 50) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Candidate Evaluation</h1>

        {/* Score */}
        <div style={styles.scoreSection}>
          <div
            style={{
              ...styles.scoreCircle,
              borderColor: getColor(evaluation.score),
              color: getColor(evaluation.score),
            }}
          >
            {evaluation.score}
          </div>
          <p style={styles.summary}>{evaluation.summary}</p>
        </div>

        {/* Cards */}
        <div style={styles.grid}>
          <Card title="Role" content={jd_structured.role} />
          <ListCard title="Strengths" items={evaluation.strengths} />
          <ListCard title="Gaps" items={evaluation.gaps} />
          <ListCard title="Risks" items={evaluation.risks} />
        </div>

        <Card title="Explanation" content={evaluation.explanation} />

        <div style={styles.skills}>
          {jd_structured.required_skills.map((s, i) => (
            <span key={i} style={styles.skill}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, content }) => (
  <div style={styles.card}>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardText}>{content}</p>
  </div>
);

const ListCard = ({ title, items }) => (
  <div style={styles.card}>
    <h3 style={styles.cardTitle}>{title}</h3>
    <ul style={styles.list}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </div>
);

const styles = {
  wrapper: {
    background: "#020617",
    minHeight: "100vh",
    padding: "40px 0",
  },
  container: {
    maxWidth: "1000px",
    margin: "auto",
    padding: "20px",
  },
  title: {
    color: "#f8fafc",
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "28px",
  },
  scoreSection: {
    textAlign: "center",
    marginBottom: "30px",
  },
  scoreCircle: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    border: "6px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "36px",
    fontWeight: "bold",
    margin: "auto",
  },
  summary: {
    color: "#94a3b8",
    marginTop: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  card: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "14px",
    border: "1px solid #1e293b",
  },
  cardTitle: {
    color: "#e2e8f0",
    marginBottom: "10px",
  },
  cardText: {
    color: "#94a3b8",
  },
  list: {
    color: "#94a3b8",
    paddingLeft: "18px",
  },
  skills: {
    marginTop: "20px",
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  skill: {
    background: "#1e293b",
    color: "#cbd5f5",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
  },
};

export default ResultDashboard;