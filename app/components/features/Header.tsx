'use client'

import { AppDispatch, RootState } from '@/app/store/store'
import { fetchMe } from '@/app/store/userSlice'
import { HEADER_WORDS } from '@/app/words/HeaderWords'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'

const Header = () => {
    const dispatch = useDispatch<AppDispatch>()
    const user = useSelector((state: RootState) => state.user)
    const router = useRouter()

    const [searchQuery, setSearchQuery] = useState('')

    useEffect(() => {
        dispatch(fetchMe())
    }, [dispatch])

    const handleSearch = () => {
        if (searchQuery.trim() !== '') {
            router.push(`/posts/${encodeURIComponent(searchQuery.trim())}`)
            setSearchQuery('')
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSearch()
    }

    return (
        <div className="w-full p-4 border-b border-gray-200 bg-white shadow-md sticky top-0 z-40">
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <button onClick={() => router.push("/")} className='cursor-pointer'>
                    <h1 className="text-[#3B82F6] text-xl sm:text-2xl font-bold">
                        {HEADER_WORDS.titleProgram}
                    </h1>
                </button>

                {/* Поиск */}
                <div className="w-full sm:w-auto flex justify-center">
                    <div className="flex items-center w-full sm:w-72 md:w-96 border border-gray-300 rounded-xl px-3 py-2 focus-within:border-blue-500 transition">
                        <input
                            type="text"
                            placeholder="Поиск..."
                            className="w-full ml-2 outline-none text-sm sm:text-base"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleKeyPress}
                        />
                        <button onClick={handleSearch} className="cursor-pointer">
                            <Search className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>
                </div>

                {/* Аватар */}
                <div className="flex justify-center sm:justify-end">
                    <img
                        className="rounded-full cursor-pointer w-10 h-10 sm:w-12 sm:h-12 object-cover border-2 border-gray-300"
                        src={
                            user.avatarUrl ??
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnrvXeM4N-h9qC3LjbLCWCoc3-ACbXMSNCAg&s"
                        }
                        alt="avatar"
                    />
                </div>
            </header>
        </div>
    )
}

export default Header
