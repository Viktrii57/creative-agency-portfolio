// Destructuring props makes the code cleaner and more professional
function ProjectCard({ project }) {
  const { title, category, image } = project;

  return (
    <article className="project-card">
      <div className="card-image-container">
        {/* loading="lazy" improves performance for a better UX score */}
        <img 
          src={image} 
          alt={`A showcase of our work on ${title}`} 
          loading="lazy" 
        />
        <div className="card-overlay">
          <span className="view-text">Explore Case Study</span>
        </div>
      </div>
      
      <footer className="card-details">
        <span className="project-category">{category}</span>
        <h3 className="project-title">{title}</h3>
      </footer>
    </article>
  );
}

export default ProjectCard;
