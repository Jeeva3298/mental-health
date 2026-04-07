import React, { useState, useEffect } from 'react';

const ResourceManagement = () => {
  const [resources, setResources] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Articles',
    description: '',
    content: '',
    image: '',
    tags: ''
  });

  const categories = ['Articles', 'Videos', 'Worksheets', 'Guided Exercises', 'Podcasts'];

  useEffect(() => {
    // Mock data
    setResources([
      { id: 1, title: 'Understanding Anxiety', category: 'Articles', status: 'Published', views: 245, dateAdded: '2024-02-15' },
      { id: 2, title: 'Mindful Breathing Exercise', category: 'Videos', status: 'Published', views: 189, dateAdded: '2024-02-14' },
      { id: 3, title: 'Daily Mood Tracker', category: 'Worksheets', status: 'Draft', views: 0, dateAdded: '2024-02-13' },
      { id: 4, title: 'Progressive Muscle Relaxation', category: 'Guided Exercises', status: 'Published', views: 312, dateAdded: '2024-02-12' },
    ]);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingResource) {
      // Update existing resource
      setResources(resources.map(r => 
        r.id === editingResource.id ? { ...formData, id: r.id } : r
      ));
    } else {
      // Add new resource
      const newResource = {
        ...formData,
        id: resources.length + 1,
        status: 'Draft',
        views: 0,
        dateAdded: new Date().toISOString().split('T')[0]
      };
      setResources([newResource, ...resources]);
    }
    setShowAddForm(false);
    setEditingResource(null);
    setFormData({
      title: '',
      category: 'Articles',
      description: '',
      content: '',
      image: '',
      tags: ''
    });
  };

  const handleEdit = (resource) => {
    setEditingResource(resource);
    setFormData(resource);
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      setResources(resources.filter(r => r.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setResources(resources.map(r => 
      r.id === id ? { ...r, status: newStatus } : r
    ));
  };

  return (
    <div className="resource-management">
      <div className="management-header">
        <h1>Resource Management</h1>
        <button className="btn-primary" onClick={() => setShowAddForm(true)}>
          + Add New Resource
        </button>
      </div>

      <div className="filters">
        <select className="filter-select">
          <option>All Categories</option>
          {categories.map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
        <select className="filter-select">
          <option>All Status</option>
          <option>Published</option>
          <option>Draft</option>
          <option>Archived</option>
        </select>
        <input
          type="text"
          placeholder="Search resources..."
          className="search-input"
        />
      </div>

      <div className="resources-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Views</th>
              <th>Date Added</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map(resource => (
              <tr key={resource.id}>
                <td>{resource.title}</td>
                <td>{resource.category}</td>
                <td>
                  <select
                    value={resource.status}
                    onChange={(e) => handleStatusChange(resource.id, e.target.value)}
                    className={`status-badge ${resource.status.toLowerCase()}`}
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Archived">Archived</option>
                  </select>
                </td>
                <td>{resource.views}</td>
                <td>{resource.dateAdded}</td>
                <td>
                  <button className="action-btn edit" onClick={() => handleEdit(resource)}>✏️</button>
                  <button className="action-btn delete" onClick={() => handleDelete(resource.id)}>🗑️</button>
                  <button className="action-btn view">👁️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <h2>{editingResource ? 'Edit Resource' : 'Add New Resource'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    rows="2"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Content</label>
                  <textarea
                    name="content"
                    rows="6"
                    value={formData.content}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Tags (comma-separated)</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => {
                  setShowAddForm(false);
                  setEditingResource(null);
                }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingResource ? 'Update' : 'Save'} Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResourceManagement;