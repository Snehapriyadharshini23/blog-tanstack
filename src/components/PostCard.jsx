import { Link } from "react-router-dom";

const PostCard = ({ post, onDelete }) => {
  return (
    <div className="post-card">
      <Link to={`/post/${post.id}`} className="post-title">
        {post.title}
      </Link>

      <p className="post-preview">
        {post.body.slice(0, 80)}...
      </p>

      <div className="card-actions">
        <Link to={`/post/${post.id}`}>Read</Link>
        <button onClick={() => onDelete(post)}>Delete</button>
      </div>
    </div>
  );
};

export default PostCard;
