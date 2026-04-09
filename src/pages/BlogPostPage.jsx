import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext';

function BlogPostPage() {
  const { theme } = useTheme();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data.slice(0, 10));
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load blog posts right now.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Loading posts...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>{error}</h2>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 2rem', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Blog Posts</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              padding: '1.5rem',
              backgroundColor: theme === 'dark' ? '#161b22' : 'white',
              color: theme === 'dark' ? '#f5f5f5' : '#111',
              borderRadius: '8px',
              boxShadow:
                theme === 'dark'
                  ? '0 4px 14px rgba(0,0,0,0.35)'
                  : '0 4px 6px rgba(0,0,0,0.05)',
              border: theme === 'dark' ? '1px solid #2a2f3a' : '1px solid transparent'
            }}
          >
            <h3 style={{ marginTop: 0, textTransform: 'capitalize' }}>{post.title}</h3>
            <p style={{ color: theme === 'dark' ? '#c2c9d3' : '#555', lineHeight: '1.5' }}>
              {post.body.slice(0, 100)}...
            </p>

            <Link
              to={`/post/${post.id}`}
              style={{
                color: theme === 'dark' ? '#8fb3ff' : '#3b49df',
                fontWeight: 'bold',
                textDecoration: 'none'
              }}
            >
              Read Full Post →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogPostPage;