import React, { useState, useEffect } from 'react';

const ResourceLibrary = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = ['all', 'Articles', 'Videos', 'Worksheets', 'Guided Exercises', 'Podcasts'];

  useEffect(() => {
    // Mock data - replace with API call
    setTimeout(() => {
      setResources([
        { id: 1, title: 'Understanding Anxiety', category: 'Articles', description: 'Learn about anxiety symptoms and coping strategies', readTime: '5 min', image: '📝' },
        { id: 2, title: 'Mindful Breathing Exercise', category: 'Videos', description: 'Guided breathing exercise for stress relief', duration: '10 min', image: '🎥' },
        { id: 3, title: 'Daily Mood Tracker', category: 'Worksheets', description: 'Track your daily mood and identify patterns', pages: 2, image: '📊' },
        { id: 4, title: 'Progressive Muscle Relaxation', category: 'Guided Exercises', description: 'Step-by-step relaxation technique', duration: '15 min', image: '🧘' },
        { id: 5, title: 'Student Mental Health Stories', category: 'Podcasts', description: 'Real stories from students', duration: '30 min', image: '🎧' },
        { id: 6, title: 'Dealing with Academic Pressure', category: 'Articles', description: 'Tips for managing study-related stress', readTime: '7 min', image: '📚' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = resources;
    
    if (searchTerm) {
      filtered = filtered.filter(resource => 
        resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(resource => resource.category === selectedCategory);
    }
    
    setFilteredResources(filtered);
  }, [searchTerm, selectedCategory, resources]);

  const handleSaveResource = (resourceId) => {
    // Save to user's saved resources
    console.log('Saved resource:', resourceId);
  };

  return (
    <div className="resource-library">
      <div className="library-header">
        <h1>Mental Health Resources</h1>
        <p>Explore our collection of articles, videos, and exercises to support your well-being</p>
      </div>

      <div className="library-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner">Loading resources...</div>
      ) : (
        <div className="resources-grid">
          {filteredResources.map(resource => (
            <div key={resource.id} className="resource-card">
              <div className="resource-image">{resource.image}</div>
              <div className="resource-content">
                <span className="resource-category">{resource.category}</span>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <div className="resource-meta">
                  <span>{resource.readTime || resource.duration || `${resource.pages} pages`}</span>
                </div>
                <div className="resource-actions">
                  <button className="btn-primary">View</button>
                  <button 
                    className="btn-icon"
                    onClick={() => handleSaveResource(resource.id)}
                    aria-label="Save resource"
                  >
                    🔖
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredResources.length === 0 && (
        <div className="no-results">
          <p>No resources found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default ResourceLibrary;