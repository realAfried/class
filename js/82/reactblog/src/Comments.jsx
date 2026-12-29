import React from 'react'

export default function Comments({ comments }) {
    return (
        <div className="comments" >
            {comments.map(comment => (
                
                    <div className="comment-card" key={comment.id}>
                        <h3 className="name-comment">{comment.name}</h3>
                        <p className="body-comment">{comment.body}</p>
                        <div className="email-comment">{comment.email}</div>
                    </div>
                ))}
        </div>
    )
}
