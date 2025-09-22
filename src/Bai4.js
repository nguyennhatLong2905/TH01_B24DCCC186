import React, { useState } from "react";

function Bai4() {
  const postsData = [
    { id: 1, text: "Học ReactJS có khó không?" },
    { id: 2, text: "Props và State là gì?" },
    { id: 3, text: "Lập trình web có vui không?" },
  ];

  // Component con Post
  const Post = ({ text }) => {
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);

    return (
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "5px",
          maxWidth: "400px",
        }}
      >
        <p>{text}</p>
        <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
        <button
          onClick={() => setDislikes(dislikes + 1)}
          style={{ marginLeft: "10px" }}
        >
          👎 {dislikes}
        </button>
      </div>
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Like/Dislike Posts</h1>
      {postsData.map((post) => (
        <Post key={post.id} text={post.text} />
      ))}
    </div>
  );
}

export default Bai4;
