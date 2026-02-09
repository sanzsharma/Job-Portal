function JobDetails({ job, onClose, onApply }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{job.title}</h2>
        <h4>{job.company}</h4>
        <p>{job.description}</p>

        <div>
          {job.skills.map(skill => (
            <span key={skill} className="skill">
              {skill}
            </span>
          ))}
        </div>

        <button onClick={onApply}>Apply Now</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default JobDetails;
