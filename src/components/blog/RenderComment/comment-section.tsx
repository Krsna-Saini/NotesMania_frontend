import { useGetCommentsQuery } from '@/state/Api/blog'
import React from 'react'

const CommentSection = ({blogId}:{
    blogId:string
}) => {
    const {data}=useGetCommentsQuery(blogId)
    console.log(data);
  return (
    <div>CommentSection</div>
  )
}

export default CommentSection