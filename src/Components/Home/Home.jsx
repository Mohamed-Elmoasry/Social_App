import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import Comment from './../Comment/Comment';
import { Link } from "react-router-dom";
import CreateCommentModal from "../CreateCommentModal/CreateCommentModal";
import CreatePost from "../CreatePost/CreatePost";

export default function Home() {
  function getAllPosts() {
    return axios.get(`https://linked-posts.routemisr.com/posts?limit=50`, {
      headers: {
        token: localStorage.getItem("userToken")
      }
    })
  }
  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["getPosts"],
    queryFn: getAllPosts,
    staleTime: 20000,
    select: ((data) => data?.data?.posts)
  })
  console.log(data?.data?.posts);
  console.log(data);


  if (isError) {
    return <div className="flex justify-center items-center py-20 text-5xl text-red-500">{error.message}...404!</div>
  }
  if (isLoading) {
    return <div className="spinner">
      <div className="double-bounce1"></div>
      <div className="double-bounce2"></div>
    </div>
  }

  // let {getAllPosts} = useContext(PostContext)
  // const [posts, setPosts] = useState([])

  //  async function getPosts(){
  //    let res = await getAllPosts()

  //    if(res.length){
  //     setPosts(res)
  //     console.log(res);
  //    }
  //   }
  //     useEffect(()=>{
  //       getPosts()
  //     },[])

 return (
  <>
    <CreatePost/>
    {data.map((post) => (
      <div
        key={post.id}
        className="w-full md:w-[80%] lg:w-[60%] my-8 rounded-md bg-slate-200 p-4 mx-auto" >
        <Link to={`/postdetails/${post.id}`} className="block">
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

        
        <CreateCommentModal postId={post.id}/>
      </div>
    ))}
  </>
);

}
