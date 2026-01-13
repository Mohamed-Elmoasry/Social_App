import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import CreateCommentModal from "../CreateCommentModal/CreateCommentModal";
import Comment from "../Comment/Comment";
import UpdatePost from "../UpdatePost/UpdatePost";
import toast from "react-hot-toast";


export default function UserPosts({ id }) {

  const queryClient = useQueryClient();

  function getUserPosts() {
    return axios.get(
      `https://linked-posts.routemisr.com/users/${id}/posts?limit=2`,
      {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      }
    );
  }

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ["UserPosts", id],
    queryFn: getUserPosts,
    select: (data) => data.data.posts,
  });

  if (isError) {
    return (
      <div className="flex justify-center items-center py-20 text-5xl text-red-500">
        {error.message}...404!
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="spinner">
        <div className="double-bounce1"></div>
        <div className="double-bounce2"></div>
      </div>
    );
  }

  function deletePost(postId) {
    axios
      .delete(`https://linked-posts.routemisr.com/posts/${postId}`, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((res) => {
        console.log(res.data.message);
        if(res.data.message === "success"){
          toast.success("Post deleted SuccessFully")
        }
        

        queryClient.invalidateQueries(["UserPosts", id]);
      })
      .catch((err) => {
        console.log(err.response.data.error);
        toast.error(err.response.data.error)
      });
  }

  return (
    <>
      {data.map((post) => (
        <div
          key={post._id}
          className="w-full md:w-[80%] lg:w-[60%] my-8 rounded-md bg-slate-200 p-4 mx-auto"
        >
          <Link to={`/postdetails/${post._id}`} className="block">
            <div className="flex justify-between items-center mb-4">
              <div className="flex gap-3 items-center">
                <img src={post.user.photo} className="size-[36px]" alt="" />
                <p>{post.user.name}</p>
              </div>
              <div className="text-xs text-slate-600">
                {post.createdAt}
              </div>
            </div>

            {post.body && <h2 className="mb-4">{post.body}</h2>}

            {post.image && (
              <img
                src={post.image}
                className="w-full rounded-md"
                alt={post.body}
              />
            )}

            {post.comments?.[0] && (
              <Comment comment={post.comments[0]} />
            )}
          </Link>

          <CreateCommentModal postId={post._id} />
          <UpdatePost id={post._id} />

          <button
            onClick={() => deletePost(post._id)}
            className=" w-full items-center gap-2 bg-red-700 text-white rounded-sm p-3 my-4 cursor-pointer hover:bg-red-800 transition"
          >
            Delete Post <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      ))}
    </>
  );
}
