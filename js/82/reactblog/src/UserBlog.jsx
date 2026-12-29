import { useEffect, useState } from 'react'
import { useParams, useLocation } from 'react-router';
import fetchJson from './Fetch';
import Comments from './Comments';
import Post from './Post';


export default function UserBlog() {
    const location = useLocation();
    const { id } = useParams();
    const userId = parseInt(id)
    const postsURL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    const [posts, setPosts] = useState(null)

    useEffect(() => {
        async function fetchData() {
            const response = await fetchJson(postsURL)
            if (response !== undefined) {
                setPosts(response)
            }
        }
        fetchData()
    }, [postsURL])



    return (
        <>
            <div className="user-header">
                {location.state?.name}'s Blog
            </div>
            <div id="post-app">
                {!posts ? <p>Loading...</p> : posts.map(post => (
                    <Post post={post} key={post.id} />
                ))}
            </div>
        </>
    )
}