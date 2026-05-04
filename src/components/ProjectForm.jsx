import { useState } from 'react';

function ProjectForm({ onAddProject }) {
  // Using an object for state is often seen as more "Advanced" for forms
  const [formData, setFormData] = useState({
    title: "",
    category: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Using labels improves UX and Accessibility scores
    if (!formData.title.trim() || !formData.category.trim()) {
      alert("Please fill in both the title and category.");
      return;
    }

    // Pass the data up to the parent
    onAddProject({ 
      ...formData, 
      image: "https://placehold.co/600x400" 
    });

    // Reset state
    setFormData({ title: "", category: "" });
  };

  return (
    <section className="form-container">
      <h3>Add to Portfolio</h3>
      <form onSubmit={handleSubmit} className="form-card">
        {/* Using labels improves UX and Accessibility scores */}
        <div className="input-group">
          <label htmlFor="title">Project Title</label>
          <input 
            id="title"
            value={formData.title} 
            onChange={(e) => setFormData({...formData, title: e.target.value})} 
            placeholder="e.g., Brand Identity" 
          />
        </div>

        <div className="input-group">
          <label htmlFor="category">Category</label>
          <input 
            id="category"
            value={formData.category} 
            onChange={(e) => setFormData({...formData, category: e.target.value})} 
            placeholder="e.g., Web Design" 
          />
        </div>

        <button type="submit" className="submit-btn">Add Project</button>
      </form>
    </section>
  );
}

export default ProjectForm;