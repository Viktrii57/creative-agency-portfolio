import ProjectCard from './ProjectCard';

function ProjectList({ projects }) {
  // UX Improvement: Handle the "No Results" state
  if (projects.length === 0) {
    return (
      <section className="no-results">
        <p>No projects found. Try a different search term!</p>
      </section>
    );
  }

  return (
    <section className="project-grid-container">
      <div className="grid">
        {projects.map((project) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectList;