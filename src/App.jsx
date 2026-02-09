import { useState } from "react";
import JobList from "./components/JobList";
import JobDetails from "./components/JobDetails";
import jobsData from "./data/jobsData";

function App() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [applied, setApplied] = useState(false);

  return (
    <div className="app">
      <h1>Available Jobs</h1>

      <JobList jobs={jobsData} onSelectJob={setSelectedJob} />

      {selectedJob && (
        <JobDetails
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onApply={() => setApplied(true)}
        />
      )}

      {applied && (
        <p className="success">
          Application submitted successfully!
        </p>
      )}
    </div>
  );
}

export default App;
