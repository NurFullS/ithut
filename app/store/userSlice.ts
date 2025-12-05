// store/userSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api } from '../api'

type UserState = {
  id: string | null
  username: string | null
  surname: string | null
  email: string | null
  avatarUrl?: string | null
  status: 'idle' | 'loading' | 'failed'
}

const initialState: UserState = {
  id: null,
  username: null,
  surname: null,
  email: null,
  avatarUrl: null,
  status: 'idle'
}

export const fetchMe = createAsyncThunk('user/fetchMe', async () => {
  const response = await api.get('/v1/users/me')
  return response.data
})

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.id = null
      state.username = null
      state.surname = null
      state.email = null
      state.avatarUrl = null
      state.status = 'idle'
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMe.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.status = 'idle'
        state.id = action.payload.id
        state.username = action.payload.username
        state.surname = action.payload.surname
        state.email = action.payload.email
        state.avatarUrl = action.payload.avatarUrl
      })
      .addCase(fetchMe.rejected, (state) => {
        state.status = 'failed'
      })
  }
})

export const { logout } = userSlice.actions
export default userSlice.reducer
