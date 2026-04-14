import { useState, useEffect, useMemo } from "react";
import { topics } from "../data/problems";
import TopicCard from "./TopicCard";

export default function Dashboard({ user, onLogout }) {
  const [completed, setCompleted] = useState({});
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const saved = localStorage.getItem(`lc_progress_${user.email}`);
    if (saved) setCompleted(JSON.parse(saved));
  }, [user.email]);

  const saveProgress = (newCompleted) => {
    setCompleted(newCompleted);
    localStorage.setItem(
      `lc_progress_${user.email}`,
      JSON.stringify(newCompleted)
    );
  };

  const toggleProblem = (id) => {
    const next = { ...completed };
    if (next[id]) delete next[id];
    else next[id] = Date.now();
    saveProgress(next);
  };

  const stats = useMemo(() => {
    let total = 0;
    let done = 0;
    const topicStats = topics.map((topic) => {
      let tTotal = 0;
      let tDone = 0;
      topic.sections.forEach((s) => {
        s.problems.forEach((p) => {
          tTotal++;
          total++;
          if (completed[p.id]) {
            tDone++;
            done++;
          }
        });
      });
      return { name: topic.name, total: tTotal, done: tDone };
    });
    return { total, done, topicStats };
  }, [completed]);

  const filteredTopics = useMemo(() => {
    if (filter === "all") return topics;
    if (filter === "incomplete") {
      return topics.filter((_, i) => {
        const s = stats.topicStats[i];
        return s.done < s.total;
      });
    }
    if (filter === "completed") {
      return topics.filter((_, i) => {
        const s = stats.topicStats[i];
        return s.done === s.total && s.total > 0;
      });
    }
    return topics;
  }, [filter, stats]);

  const overallPercent = stats.total
    ? Math.round((stats.done / stats.total) * 100)
    : 0;

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="topbar-left">
          <h1>DSA Tracker</h1>
        </div>
        <div className="topbar-right">
          <span className="user-name">{user.name}</span>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <div className="stats-banner">
        <div className="overall-progress">
          <div className="overall-info">
            <span className="overall-label">Overall Progress</span>
            <span className="overall-count">
              {stats.done} / {stats.total} problems solved
            </span>
          </div>
          <div className="progress-bar-large">
            <div
              className="progress-fill-large"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <span className="overall-percent">{overallPercent}%</span>
        </div>
        <div className="stat-cards">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card done">
            <span className="stat-number">{stats.done}</span>
            <span className="stat-label">Solved</span>
          </div>
          <div className="stat-card remaining">
            <span className="stat-number">{stats.total - stats.done}</span>
            <span className="stat-label">Remaining</span>
          </div>
          <div className="stat-card topics-count">
            <span className="stat-number">{topics.length}</span>
            <span className="stat-label">Topics</span>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All Topics
        </button>
        <button
          className={`filter-btn ${filter === "incomplete" ? "active" : ""}`}
          onClick={() => setFilter("incomplete")}
        >
          In Progress
        </button>
        <button
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <div className="topics-grid">
        {filteredTopics.map((topic) => {
          const idx = topics.indexOf(topic);
          const ts = stats.topicStats[idx];
          return (
            <TopicCard
              key={topic.name}
              topic={topic}
              stats={ts}
              completed={completed}
              expanded={expandedTopic === topic.name}
              onToggleExpand={() =>
                setExpandedTopic(
                  expandedTopic === topic.name ? null : topic.name
                )
              }
              onToggleProblem={toggleProblem}
            />
          );
        })}
      </div>
    </div>
  );
}
