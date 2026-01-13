
export default function Comment({comment}) {
  console.log(comment);
  let {commentCreator,content,createdAt} = comment
  return (
    <div className="w-full rounded-md border-2 border-slate-900 p-2 my-2 bg-slate-500 text-white">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={commentCreator?.photo} className="size-[36px]" alt="" />
        <p>{commentCreator?.name}</p>
        </div>
        <span className="text-slate-100 text-sm">{createdAt}</span>
      </div>
      <div className="content m-2">{content}</div>
    </div>
  )
}
