import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import BlogPost from '../components/BlogPost/BlogPost';

function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPostData() {
      try {
        setLoading(true);
        setError('');

        const postResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!postResponse.ok) {
          throw new Error('Failed to fetch post');
        }
        const postData = await postResponse.json();
        setPost(postData);

        const userResponse = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );
        if (!userResponse.ok) {
          throw new Error('Failed to fetch user');
        }
        const userData = await userResponse.json();
        setUser(userData);

        const commentsResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}/comments`
        );
        if (!commentsResponse.ok) {
          throw new Error('Failed to fetch comments');
        }
        const commentsData = await commentsResponse.json();
        setComments(commentsData);

        setLoading(false);
      } catch {
        setError('Unable to load this blog post.');
        setLoading(false);
      }
    }

    fetchPostData();
  }, [id]);

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Loading post...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>{error}</h2>;
  }

  if (!post) {
    return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Post not found.</h2>;
  }

  return <BlogPost post={post} user={user} comments={comments} setComments={setComments} />;
}

export default IndividualPostPage;