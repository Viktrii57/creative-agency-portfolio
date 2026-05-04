import { useMemo, useState } from 'react'
import { initialProjects } from './data/initialProjects';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import FilterBar from './components/FilterBar';
import './App.css'

function App() {
  // Core state for the portfolio app.
  // `projects` holds the current list of work items.
  // `search` stores the current search query used to filter projects.
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");

  // Add a new project at the beginning of the list so it appears first.
  // Using Date.now() as a lightweight unique id for demo purposes.
  const addProject = (newProject) => {
    setProjects([{ ...newProject, id: Date.now() }, ...projects]);
  };

  // Memoize filtered results so the list only recalculates when
  // the source data or search query changes.
  const filteredProjects = useMemo(
    () => projects.filter((project) =>
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.category.toLowerCase().includes(search.toLowerCase())
    ),
    [projects, search]
  );

  // Derive the unique category count for the dashboard summary.
  // Since categories are derived from projects, only recalc when the project
  // list itself changes.
  const categories = useMemo(
    () => [...new Set(projects.map((project) => project.category))],
    [projects]
  );

  // The App layout is split into a left sidebar for navigation and search,
  // and a right workspace for dashboard content and project listings.
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">⟡</div>
          <div>
            <p className="brand-label">Lumen Studio</p>
            <h2 className="brand-title">Portfolio HQ</h2>
            <p className="brand-caption">Agency Showcase</p>
          </div>
        </div>

        <div className="sidebar-summary">
          <div className="summary-card">
            <p>Total Work</p>
            <strong>{projects.length}</strong>
          </div>
          <div className="summary-card">
            <p>Categories</p>
            <strong>{categories.length}</strong>
          </div>
        </div>

        <div className="sidebar-panel">
          <h3>Search the archive</h3>
          <FilterBar search={search} onSearch={setSearch} />
        </div>
      </aside>

      <main className="workspace">
        <section className="hero-panel">
          <div className="hero-copy">
            <span className="hero-tag">Creative operations reimagined</span>
            <h1>Launch every case study with style.</h1>
            <p>
              Use the dashboard to filter active work, add new portfolio pieces, and preview the latest campaign showcase.
            </p>
          </div>
          <div className="hero-cards">
            <article className="hero-card">
              <span>Active projects</span>
              <strong>{filteredProjects.length}</strong>
            </article>
            <article className="hero-card subdued">
              <span>Live categories</span>
              <strong>{categories.length}</strong>
            </article>
          </div>
        </section>

        <section className="content-grid">
          <article className="panel form-panel">
            <div className="panel-header">
              <p className="panel-label">Add new work</p>
              <h2>Fresh portfolio entry</h2>
            </div>
            <ProjectForm onAddProject={addProject} />
          </article>

          <article className="panel list-panel">
            <div className="panel-header space-between">
              <div>
                <p className="panel-label">Portfolio preview</p>
                <h2>Featured cases</h2>
              </div>
              <span className="result-pill">{filteredProjects.length} results</span>
            </div>
            <ProjectList projects={filteredProjects} />
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
