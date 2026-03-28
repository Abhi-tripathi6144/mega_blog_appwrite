import React, {useState, useEffect} from 'react'
import { Container, Postcard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])
    
    // Move the fetch INSIDE the useEffect
    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, []) // The empty array makes sure this only runs ONCE

  return (
    <div className="min-h-full w-full py-8">
        <Container>
            {/* Use grid, tell it to make 4 columns, and add a gap of 6 */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                {posts.map((post) => (
                    <div key={post.$id} className='rounded-2xl border-3'>
                        <Postcard {...post} />
                    </div>
                ))}
            </div>
        </Container>
    </div>
  )
}

export default AllPosts