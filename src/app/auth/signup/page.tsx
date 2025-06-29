'use client'

import React, { useState } from 'react'
import { User, Mail, Lock } from 'lucide-react'
import { useSignupMutation } from '@/state/Api/user/api'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Button } from '@/components/ui/stateful-button'

const Signup = () => {
  // Form input states
  const [username, setUsername] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const [signup] = useSignupMutation()
  const router = useRouter()

  // Edge case validation helpers
  const isEmailValid = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const isPasswordStrong = (password: string) =>
    password.length >= 6

  // Handler for registration form submission
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    // Basic client-side validations
    if (!isEmailValid(email)) {
      toast.error('Please enter a valid email address.')
      return
    }

    if (!isPasswordStrong(password)) {
      toast.error('Password must be at least 6 characters long.')
      return
    }

    if (username.trim().length < 3) {
      toast.error('Username must be at least 3 characters long.')
      return
    }

    setLoading(true)

    try {
      const result = await signup({ username, email, password }).unwrap()

      if (result?.data) {
        toast.success('Registration successful')
        router.push('/auth/login')
      } else {
        toast.error(result?.errors?.[0]?.message || 'Registration failed. Please try again.')
      }
    } catch (error) {
      console.error('Registration error:', error)
      toast.error('An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-purple-700 via-pink-500 to-rose-500 flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl flex overflow-hidden">

        {/* Left promotional section */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-800 to-pink-600 text-white flex-col items-center justify-center p-10 text-center">
          <h2 className="text-4xl font-bold mb-4">Join Us!</h2>
          <p className="text-lg">Create your account and get started today.</p>
        </div>

        {/* Signup form section */}
        <div className="w-full md:w-1/2 p-10 flex flex-col text-black justify-center bg-gray-50">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">User Signup</h2>

          <form className="space-y-6" onSubmit={handleRegister}>
            {/* Username input */}
            <div className="relative">
              <User className="absolute top-3 left-3 text-gray-400" />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                type='text'
                placeholder='Username'
                className='w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none'
              />
            </div>

            {/* Email input */}
            <div className="relative">
              <Mail className="absolute top-3 left-3 text-gray-400" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type='email'
                placeholder='Email'
                className='w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none'
              />
            </div>

            {/* Password input */}
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-400" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type='password'
                placeholder='Password'
                className='w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none'
              />
            </div>

            {/* Submit button */}
            <Button
              disabled={loading}
              type='submit'
              className='mx-auto bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-purple-700 hover:to-pink-600'
            >
              {loading ? 'Registering...' : 'Register'}
            </Button>
          </form>

          {/* Navigation to login page */}
          <p className='mt-6 text-center text-gray-500'>
            Already have an account?{' '}
            <button
              onClick={() => router.push("/auth/login")}
              className='text-pink-600 hover:underline cursor-pointer'
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup
