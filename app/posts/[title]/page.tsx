'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { api } from '@/app/api'
import Header from '@/app/components/features/Header'

interface User {
  id: number
  username: string
  surname: string
  email: string
  avatarUrl: string
}

interface Post {
  id: number
  title: string
  description: string
  category: string
  postUrl: string
  fileName: string
  user: User
}

const PostPage = () => {
  const params = useParams()
  const router = useRouter()

  let titleParam: string
  if (!params?.title) {
    return <p className="p-4 text-red-500">Неверный URL</p>
  } else if (Array.isArray(params.title)) {
    titleParam = params.title[0]
  } else {
    titleParam = params.title
  }

  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get<Post[]>(`/v1/post/get-post/${titleParam}`)
        setPosts(res.data)
      } catch (err) {
        console.error(err)
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [titleParam])

  if (loading) return <p className="p-4">Загрузка...</p>
  if (posts.length === 0) return <p className="p-4">Посты не найдены</p>

  return (
    <>
      <Header />
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="border rounded-lg overflow-hidden shadow-sm flex flex-col">
            <img
              src={post.postUrl}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-3 flex flex-col flex-1">
              <h2 className="font-bold text-lg">{post.title}</h2>
              <p className="text-gray-600 text-sm mt-1 flex-1">{post.description}</p>
              <p className="text-gray-400 text-xs mt-1">{post.category}</p>
              <div className="flex items-center gap-2 mt-2">
                <img
                  src={post.user.avatarUrl || 'https://via.placeholder.com/40'}
                  alt={post.user.username}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div onClick={() => router.push(`/profile/${encodeURIComponent(post.user.username)}`)} className="cursor-pointer">
                  <p className="text-gray-500 text-xs">
                    {post.user.username} {post.user.surname}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default PostPage
