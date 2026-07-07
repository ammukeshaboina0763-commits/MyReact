import React, { useState } from "react";

function App() {
  const initialPosts = [
    {
      id: 1,
      name: "Vinay",
      likes: 0,
      image: "https://i.pinimg.com/736x/3f/2e/db/3f2edb4bc5655d100146edd1f7acfdda.jpg?nii=t",
    },
    {
      id: 2,
      name: "Tushar",
      likes: 0,
      image: "https://i.pinimg.com/736x/3c/39/4b/3c394b588a75ccd996e091ed80929773.jpg",
    },
    {
      id: 3,
      name: "Asiya",
      likes: 0,
      image: "https://i.pinimg.com/originals/e9/30/79/e930792d9ded376f4dee50ae279ddb58.jpg",
    },
  ];

  const [posts, setPosts] = useState(initialPosts);

  const handleLike = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id
        ? { ...post, likes: post.likes + 1 }
        : post
    );

    setPosts(updatedPosts);
  };

  return (
    <div style={styles.container}>
      <h1>Mini Image Feed</h1>

      {posts.map((post) => (
        <div key={post.id} style={styles.card}>
          <img src={post.image} alt={post.name} style={styles.image} />

          <h3>{post.name}</h3>

          <button
            style={styles.button}
            onClick={() => handleLike(post.id)}
          >
            ❤️ Like ({post.likes})
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial",
  },

  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "20px",
    width: "320px",
  },

  image: {
    width: "100%",
    borderRadius: "10px",
  },

  button: {
    padding: "10px 15px",
    backgroundColor: "pink",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
        marginTop: "10px",
  },
};

export default App;