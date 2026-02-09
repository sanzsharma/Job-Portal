function JobCard({ job, onClick }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <span>{job.type}</span>

      <button onClick={() => onClick(job)}>
        View Details
      </button>
    </div>
  );
}

export default JobCard;
