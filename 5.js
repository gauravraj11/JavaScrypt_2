const fetchUser    = () => Promise.resolve({ id: 1, name: 'Alice' });
const fetchPosts   = () => Promise.reject('Posts service down');
const fetchComments = () => Promise.resolve([{ text: 'Great!' }]);

async function loadDashboard() {
  const [user, posts, comments] = await Promise.allSettled([
    fetchUser(),
    fetchPosts(),
    fetchComments()
  ]);

  return {
    user:     user.status === 'fulfilled' ? user.value : null,
    posts:    posts.status === 'fulfilled' ? posts.value : [],
    comments: comments.status === 'fulfilled' ? comments.value : [],
    errors:   [user, posts, comments]
                .filter(r => r.status === 'rejected')
                .map(r => r.reason)
  };
}

loadDashboard().then(console.log);