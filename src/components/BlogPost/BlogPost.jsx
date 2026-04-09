import { useState } from 'react';
import { useTheme } from '../../ThemeContext';
import styles from './BlogPost.module.css';

function BlogPost({ post, user, comments, setComments }) {
  const { theme } = useTheme();

  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [postingError, setPostingError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !commentText.trim()) {
      setPostingError('Please fill in both fields.');
      return;
    }

    setPostingError('');

    const newComment = {
      name: name.trim(),
      body: commentText.trim(),
      email: 'student@example.com'
    };

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${post.id}/comments`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newComment)
        }
      );

      if (!response.ok) {
        throw new Error('Failed to post comment');
      }

      const savedComment = await response.json();

      setComments([
        ...comments,
        {
          ...savedComment,
          id: savedComment.id || Date.now()
        }
      ]);

      setName('');
      setCommentText('');
    } catch {
      setPostingError('Unable to post comment right now.');
    }
  };

  const inputStyle = {
    padding: '0.85rem',
    borderRadius: '8px',
    border: theme === 'dark' ? '1px solid #394150' : '1px solid #ccc',
    backgroundColor: theme === 'dark' ? '#0f1115' : 'white',
    color: theme === 'dark' ? '#f5f5f5' : '#111',
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit'
  };

  const commentBoxStyle = {
    padding: '0.85rem',
    borderRadius: '8px',
    border: theme === 'dark' ? '1px solid #394150' : '1px solid #ccc',
    backgroundColor: theme === 'dark' ? '#0f1115' : 'white',
    color: theme === 'dark' ? '#f5f5f5' : '#111',
    marginBottom: '1rem'
  };

  return (
    <div
      style={{
        maxWidth: '700px',
        margin: '2rem auto',
        padding: '2rem',
        borderRadius: '10px',
        backgroundColor: theme === 'dark' ? '#161b22' : 'white',
        color: theme === 'dark' ? '#f5f5f5' : '#111',
        boxShadow:
          theme === 'dark'
            ? '0 4px 14px rgba(0,0,0,0.35)'
            : '0 4px 8px rgba(0,0,0,0.08)'
      }}
    >
      <h1 style={{ textTransform: 'capitalize' }}>{post.title}</h1>

      <div className={styles.postMetadata}>
        <p><strong>Author:</strong> {user ? user.name : 'Loading...'}</p>
        <p><strong>Email:</strong> {user ? user.email : 'Loading...'}</p>
        <p><strong>Post ID:</strong> {post.id}</p>
      </div>

      <p className={styles.postContent}>{post.body}</p>

      <div className={styles.commentsSection}>
        <h2>Leave a Comment</h2>

        <form className={styles.commentForm} onSubmit={handleSubmit}>
          <input
            type="text"
            id="commentName"
            name="commentName"
            autoComplete="name"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <textarea
            id="commentText"
            name="commentText"
            placeholder="Your Comment"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            rows="5"
            style={inputStyle}
          ></textarea>

          <button type="submit" className={styles.submitButton}>
            Submit Comment
          </button>
        </form>

        {postingError && <p>{postingError}</p>}

        <div className={styles.existingComments}>
          <h3>Comments</h3>

          {comments.length === 0 ? (
            <p>No comments yet. Be the first to comment!</p>
          ) : (
            <ul>
              {comments.map((comment) => (
                <li key={comment.id} style={commentBoxStyle}>
                  <strong>{comment.name}:</strong> {comment.body}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default BlogPost;