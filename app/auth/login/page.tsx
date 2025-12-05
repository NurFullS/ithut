'use client'

import React from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import axios from 'axios'

type LoginFormInputs = {
  email: string
  password: string
}

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>()

  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    try {
      const res = await axios.post('http://localhost:8080/v1/users/login', data, {
        withCredentials: true // если используешь куки
      })
      console.log('Login successful:', res.data)
      alert('Login successful!')
      window.location.href = "/"
    } catch (err: any) {
      console.error('Login error:', err)
      alert('Login failed: ' + err.response?.data || err.message)
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: '2rem' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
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

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LoginPage
