'use client'

import React, { useState } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import axios from 'axios'

type RegisterFormInputs = {
  username: string
  surname: string
  email: string
  password: string
  avatar: FileList
}

const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>()
  const [loading, setLoading] = useState(false)

  const onSubmit: SubmitHandler<RegisterFormInputs> = async (data) => {
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('data', JSON.stringify({
        username: data.username,
        surname: data.surname,
        email: data.email,
        password: data.password
      }))
      if (data.avatar && data.avatar.length > 0) {
        formData.append('avatar', data.avatar[0])
      }

      const res = await axios.post('http://localhost:8080/v1/users/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
      })

      console.log('Registration success:', res.data)
      alert('Registration successful!')
    } catch (err: any) {
      console.error('Registration error:', err)
      alert('Registration failed: ' + err.response?.data || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: '2rem' }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Username</label>
          <input
            type="text"
            {...register('username', { required: 'Username is required' })}
          />
          {errors.username && <p style={{ color: 'red' }}>{errors.username.message}</p>}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>surname</label>
          <input
            type="text"
            {...register('surname', { required: 'Surname is required' })}
          />
          {errors.surname && <p style={{ color: 'red' }}>{errors.surname.message}</p>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Email</label>
          <input
            type="email"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Password</label>
          <input
            type="password"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <p style={{ color: 'red' }}>{errors.password.message}</p>}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Avatar</label>
          <input
            type="file"
            {...register('avatar', { required: 'Avatar is required' })}
          />
          {errors.avatar && <p style={{ color: 'red' }}>{errors.avatar.message}</p>}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  )
}

export default RegisterPage
