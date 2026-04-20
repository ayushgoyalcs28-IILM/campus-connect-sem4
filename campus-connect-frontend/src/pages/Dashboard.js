import React, { useEffect, useState } from "react";
import { getFeed } from "../services/api";

function Dashboard({ user }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (user) {
      getFeed(user.user_id).then(setPosts);
    }
  }, [user]);

  return (
    <div>
      <h2>Feed</h2>
      {posts.map(post => (
        <div key={post.post_id}>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;