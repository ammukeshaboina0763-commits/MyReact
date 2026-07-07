import React from "react";

import { Link } from "react-router-dom";

import posts from "../data";

function Home() {
  return (
    <div className="container">

      <h1 className="heading">
        📘 Blog Posts
      </h1>

      <div className="card-container">

        {posts.map((post) => (
          <div className="card" key={post.id}>

            <h2>{post.title}</h2>

            <p>
              <strong>Author:</strong> {post.author}
            </p>

            <Link to={`/post/${post.id}`}>
              Read More
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;