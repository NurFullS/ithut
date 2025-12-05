'use client'

import React, { useEffect, useState } from 'react'
import { Post } from '@/app/types/types'
import { api } from '@/app/api'

const PostComponent = () => {
    const [posts, setPosts] = useState<Post[]>([])
    
    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get('/v1/post/all-posts')
                setPosts(res.data)
            } catch (error) {
                console.error('Error fetching posts:', error)
            }
        }
        fetch()
    }, [])

    return (
        <div>
            {posts.map(post => (
                <div key={post.id}>
                    <img src={post.postUrl} alt="" />
                    <h2>{post.title}</h2>
                    <p>{post.description}</p>
                    <div>
                        <img src={post.user.avatarUrl} alt="" />
                        <span>{post.user.username} {post.user.surname}</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default PostComponent
