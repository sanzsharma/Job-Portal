import JobCard from "./JobCard";

function JobList({ jobs, onSelectJob }) {
  return (
    <div>
      {jobs.map(job => (
        <JobCard
          key={job.id}
          job={job}
          onClick={onSelectJob}
        />
      ))}
    </div>
  );
}

export default JobList;
