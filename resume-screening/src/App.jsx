import React, { useState } from "react";
import ResultDashboard from "./result_dashboard";
import ResumeUpload from "./form_component";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div>
      <ResumeUpload setResult={setResult} />
      {result && <ResultDashboard data={result} />}
    </div>
  );
}

export default App;