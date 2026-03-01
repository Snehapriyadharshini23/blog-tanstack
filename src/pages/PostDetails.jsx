import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchPostById } from "../api/postsApi";

const PostDetails = () => {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["post", Number(id)],
    queryFn: () => fetchPostById(Number(id)),
  });

  if (isLoading) return <p className="loading">Loading...</p>;

  return (
    <div className="details-wrapper">
      <div className="details-card">
        
        {/* Back button */}
        <button
          className="back-btn"
          onClick={() => window.history.back()}
        >
          ← Back
        </button>

        <h1 className="details-title">{data.title}</h1>
        <p className="details-body">{data.body}</p>

      </div>
    </div>
  );
};

export default PostDetails;

