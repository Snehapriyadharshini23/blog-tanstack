import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../api/postsApi";

const PostForm = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
      setTitle("");
      setBody("");
    },
  });

  const submitHandler = (e) => {
    e.preventDefault();
    mutation.mutate({ title, body });
  };

  return (
    <form className="form-card" onSubmit={submitHandler}>
      <h3>Create New Blog</h3>
      <input
        placeholder="Blog Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Blog Content"
        value={body}
        onChange={e => setBody(e.target.value)}
        required
      />
      <button disabled={mutation.isLoading}>
        {mutation.isLoading ? "Publishing..." : "Publish"}
      </button>
    </form>
  );
};

export default PostForm;
