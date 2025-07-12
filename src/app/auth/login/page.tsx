'use client'
import { setIsAuthenticated, setUser } from '@/state/Global'
import { Lock, Mail } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { cn, UserType } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import { useLoginMutation } from '@/state/Api/user/api'
import { toast } from 'sonner'

type LoginResponse = {
  data: {
    authenticateUser: UserType
  }
}

const Login = () => {

  const [email, setEmail] = useState<string>('krishnasaini27169@gmail.com')
  const [password, setPassword] = useState<string>('kinnu005w')
  const [loading, setLoading] = useState<boolean>(false)
  const router = useRouter()

  const [Login] = useLoginMutation()
  const dispatch = useDispatch()

  // function to handle login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.info('Email and password are required');
      return;
    }

    setLoading(true);

    const loginPromise = Login({ email, password }).unwrap();

    toast.promise(
      loginPromise,
      {
        loading: 'Logging in...',
        success: (response: LoginResponse) => {
          if (response.data) {
            const user = response.data.authenticateUser;

            dispatch(setUser({ ...user, createdAt: user.createdAt.toString() }));
            dispatch(setIsAuthenticated(true));
            setLoading(false);
            router.push('/');
            return 'Login successful';
          } else {
            setLoading(false);
            return 'Either email or password is not correct';
          }
        },
        error: (err) => {
          setLoading(false);
          console.log(err)
          return err?.message || 'Some error has occurred!'
        }
      }
    )
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-purple-700 via-pink-500 to-rose-500 flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl flex overflow-hidden">
        {/* Left visual section */}
        <div className="hidden md:flex w-1/2 relative">
          <div className="hidden md:flex w-full bg-gradient-to-br from-purple-800 to-pink-600 text-white flex-col items-center justify-center p-10 text-center">
            <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
            <p className="text-lg">Login to continue your amazing journey with us!</p>
          </div>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin} className="w-full md:w-1/2 p-10 flex flex-col justify-center text-black bg-gray-50">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">User Login</h2>
          <div className="space-y-6">

            {/* mail input section */}
            <div className="relative flex items-center">
              <Mail className="absolute left-3 text-gray-400" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type='email'
                placeholder='Email'
                className='w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none'
              />
            </div>

            {/* password input section */}
            <div className="relative flex items-center">
              <Lock className="absolute left-3 text-gray-400" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type='password'
                placeholder='Password'
                className='w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none'
              />
            </div>

            {/* forget password functionality*/}
            <div className='text-right'>
              <a href='#' className='text-pink-600 hover:underline text-sm'>Forgot Password?</a>
            </div>

            {/* submit button */}
            <button
              type='submit'
              onClick={handleLogin}
              disabled={loading || !email || !password}
              className={cn(
                'w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-lg hover:from-purple-700 hover:to-pink-600 transition duration-300 flex items-center justify-center',
                (loading || !email || !password) && 'opacity-50 cursor-not-allowed'
              )}
            >
              Login
            </button>
          </div>

          {/* Register Navigator */}
          <p className='mt-6 text-center text-gray-500'>
            Don&apos;t have an account?{' '}

            <button 
            type='button'
            onClick={() => {
              router.push('/auth/signup')
            }}
            className='text-pink-600 hover:underline cursor-pointer'>
              Sign Up
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
