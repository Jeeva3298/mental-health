import React, { useState, useEffect } from 'react';

const PeerForum = ({ user }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState([]);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock data
    setCategories([
      { id: 'all', name: 'All Topics', icon: '📋' },
      { id: 'general', name: 'General Discussion', icon: '💭' },
      { id: 'anxiety', name: 'Anxiety Support', icon: '😰' },
      { id: 'depression', name: 'Depression', icon: '🌧️' },
      { id: 'academic', name: 'Academic Stress', icon: '📚' },
      { id: 'relationships', name: 'Relationships', icon: '💕' },
      { id: 'selfcare', name: 'Self-Care Tips', icon: '🧘' },
    ]);

    setPosts([
      {
        id: 1,
        title: 'Tips for managing exam anxiety?',
        author: 'Sarah M.',
        date: '2024-02-20',
        category: 'anxiety',
        replies: 15,
        views: 124,
        lastActive: '2 hours ago',
        pinned: true
      },
      {
        id: 2,
        title: 'Feeling overwhelmed with coursework',
        author: 'John D.',
        date: '2024-02-19',
        category: 'academic',
        replies: 23,
        views: 189,
        lastActive: '5 hours ago',
        pinned: false
      },
      {
        id: 3,
        title: 'How to start a self-care routine',
        author: 'Emma W.',
        date: '2024-02-18',
        category: 'selfcare',
        replies: 31,
        views: 256,
        lastActive: '1 day ago',
        pinned: true
      },
      {
        id: 4,
        title: 'Support for homesickness',
        author: 'Alex K.',
        date: '2024-02-17',
        category: 'general',
        replies: 12,
        views: 98,
        lastActive: '2 days ago',
        pinned: false
      },
    ]);
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCreatePost = () => {
    // API call to create post
    const newPostObj = {
      id: posts.length + 1,
      ...newPost,
      author: user.name,
      date: new Date().toISOString().split('T')[0],
      replies: 0,
      views: 0,
      lastActive: 'Just now',
      pinned: false
    };
    setPosts([newPostObj, ...posts]);
    setShowNewPost(false);
    setNewPost({ title: '', content: '', category: 'general' });
  };

  return (
    <div className="peer-forum">
      <div className="forum-header">
        <h1>Peer Support Forum</h1>
        <p>Connect with fellow students, share experiences, and support each other</p>
        <button className="btn-primary" onClick={() => setShowNewPost(true)}>
          + New Discussion
        </button>
      </div>

      <div className="forum-layout">
        <aside className="forum-sidebar">
          <div className="categories-list">
            <h3>Categories</h3>
            <ul>
              {categories.map(category => (
                <li
                  key={category.id}
                  className={selectedCategory === category.id ? 'active' : ''}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="forum-guidelines">
            <h3>Forum Guidelines</h3>
            <ul>
              <li>Be respectful and supportive</li>
              <li>Maintain confidentiality</li>
              <li>No professional advice</li>
              <li>Report concerns to moderators</li>
            </ul>
          </div>
        </aside>

        <main className="forum-main">
          <div className="forum-toolbar">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search discussions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <div className="posts-list">
            {filteredPosts.map(post => (
              <div key={post.id} className={`post-card ${post.pinned ? 'pinned' : ''}`}>
                {post.pinned && <span className="pinned-badge">📌 Pinned</span>}
                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p className="post-meta">
                    Posted by {post.author} • {post.date} • in {categories.find(c => c.id === post.category)?.name}
                  </p>
                  <div className="post-stats">
                    <span>💬 {post.replies} replies</span>
                    <span>👁️ {post.views} views</span>
                    <span>⏱️ Last active {post.lastActive}</span>
                  </div>
                </div>
                <button className="btn-secondary">View Discussion</button>
              </div>
            ))}
          </div>
        </main>
      </div>

      {showNewPost && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Create New Discussion</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreatePost(); }}>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                  required
                >
                  {categories.filter(c => c.id !== 'all').map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  required
                  placeholder="Enter a descriptive title"
                />
              </div>

              <div className="form-group">
                <label>Content</label>
                <textarea
                  rows="6"
                  value={newPost.content}
                  onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  required
                  placeholder="Share your thoughts, questions, or experiences..."
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowNewPost(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Post Discussion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PeerForum;