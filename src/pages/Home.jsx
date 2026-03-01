import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPosts, deletePost } from "../api/postsApi";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";

const Home = () => {
  const queryClient = useQueryClient();

  const { data = [], isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
    },
  });

  if (isLoading) return <p className="loading">Loading blogs...</p>;

  return (
    <div className="container">
      <PostForm />

      <div className="grid">
        {data.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onDelete={(post) => {
              if (confirm("Delete this blog?")) {
                deleteMutation.mutate(post);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
