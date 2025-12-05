'use client'

import { useParams } from 'next/navigation'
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

const ProfilePage = () => {
  const params = useParams()
  let usernameParam: string
  if (!params?.username) return <p className="p-4 text-red-500">Неверный URL</p>
  usernameParam = Array.isArray(params.username) ? params.username[0] : params.username

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get<User>(`/v1/users/get-username/${usernameParam}`)
        setUser(res.data)
      } catch (err) {
        console.error(err)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [usernameParam])

  if (loading) return <p className="p-4">Загрузка...</p>
  if (!user) return <p className="p-4">Пользователь не найден</p>

  return (
    <>
      <Header />
      <div className="p-4 flex flex-col items-center gap-4">
        <img
          src={user.avatarUrl || 'https://via.placeholder.com/150'}
          alt={user.username}
          className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
        />
        <h2 className="text-2xl font-bold">{user.username} {user.surname}</h2>
        <p className="text-gray-600">{user.email}</p>
      </div>
    </>
  )
}

export default ProfilePage
