const difficultyColors = {
  Easy: "#00b8a3",
  Medium: "#ffc01e",
  Hard: "#ff375f",
  Mixed: "#a78bfa",
  "Medium / Hard": "#ff8c00",
};

export default function TopicCard({
  topic,
  stats,
  completed,
  expanded,
  onToggleExpand,
  onToggleProblem,
}) {
  const percent = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className={`topic-card ${expanded ? "expanded" : ""}`}>
      <div className="topic-header" onClick={onToggleExpand}>
        <div className="topic-info">
          <h3>{topic.name}</h3>
          <span className="topic-count">
            {stats.done}/{stats.total}
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="topic-meta">
          <span className="topic-percent">{percent}%</span>
          <span className={`chevron ${expanded ? "open" : ""}`}>&#9660;</span>
        </div>
      </div>

      {expanded && (
        <div className="topic-body">
          {topic.sections.map((section) => (
            <div key={section.difficulty} className="section">
              <h4
                className="section-title"
                style={{
                  color: difficultyColors[section.difficulty] || "#888",
                }}
              >
                {section.difficulty}
              </h4>
              <ul className="problem-list">
                {section.problems.map((problem) => (
                  <li
                    key={problem.id}
                    className={`problem-item ${completed[problem.id] ? "done" : ""}`}
                  >
                    <label className="problem-label">
                      <input
                        type="checkbox"
                        checked={!!completed[problem.id]}
                        onChange={() => onToggleProblem(problem.id)}
                      />
                      <span className="checkmark" />
                      <span className="problem-title">{problem.title}</span>
                    </label>
                    <a
                      href={problem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="solve-link"
                    >
                      Solve &rarr;
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
