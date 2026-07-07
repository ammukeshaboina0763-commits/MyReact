import React from "react";

import {
  useParams,
  Link,
} from "react-router-dom";

import posts from "../data";

function Content() {

  const { id } = useParams();

  const post = posts.find(
    (item) => item.id === Number(id)
  );

  if (!post) {
    return <h2>Post Not Found</h2>;
  }

  return (
    <div className="details">

      <h1>{post.title}</h1>

      <p>
        <strong>Author:</strong> {post.author}
      </p>

      <p>{post.content}</p>

      <Link to="/" className="back-btn">
        Back to Home
      </Link>

    </div>
  );
}

export default Content;