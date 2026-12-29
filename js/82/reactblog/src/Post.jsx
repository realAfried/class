import React from 'react'
import { useEffect, useState } from 'react'
import fetchJson from './Fetch';
import Comments from './Comments';


export default function Post({ post }) {
    const [comments, setComments] = useState(null)
    const [commentsShown, setCommentsShown] = useState(false)
    const commentsURL = `https://jsonplaceholder.typicode.com/comments?postId=${post.id}`

    async function showComments(){
        if(comments === null){
            const response = await fetchJson(commentsURL)
            if (response !== undefined) {
                setComments(response)
            }
        }
        setCommentsShown(!commentsShown)
    }

    return (
        <div className="post-card" key={post.id}>
            <h2 className="postTitle">{post.title}</h2>
            <p className="post">{post.body}</p>
            <div className="flex-center space-between">
                <button onClick={showComments} className="commentsBtn">
                    {commentsShown ? 'Hide Comments' : 'Show Comments'}
                </button>
                <div>
                    <span className="icon-heart"></span>
                    <span className="icon-repost"></span>
                    <span className="icon-bookmark"></span>
                </div>
            </div>
            {commentsShown && comments &&
                <Comments comments={comments} />
            }
        </div>
    )
}
