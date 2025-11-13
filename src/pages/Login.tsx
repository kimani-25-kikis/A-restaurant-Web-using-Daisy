import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SignIn from '../assets/login.svg'
import { Link } from 'react-router'

const Login: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl overflow-hidden w-full max-w-6xl shadow-2xl">
                    {/* Image Section */}
                    <div className="flex items-center justify-center bg-blue-50 p-4">
                        <img
                            src={SignIn}
                            alt="Login"
                            className="w-full max-w-96 rounded-2xl h-auto"
                        />
                    </div>
                    {/* Form Section */}
                    <div className="flex items-center justify-center p-8">
                        <div className="w-full max-w-96 bg-white rounded-2xl p-8">
                            <div className="text-center mb-6">
                                <h2 className="text-3xl font-bold text-green-800 mb-2">
                                    Welcome Back
                                </h2>
                                <p className="text-gray-500 text-base">
                                    Sign in to your Mathe's EATERY account
                                </p>
                            </div>

                            <form className="flex flex-col gap-5">
                                {/* Email Field */}
                                <div>
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                        htmlFor="email"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                </div>

                                {/* Password Field */}
                                <div>
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                        htmlFor="password"
                                    >
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                </div>

                                {/* Forgot Password Link */}
                                <div className="text-right">
                                    <Link to="#" className="text-amber-600 no-underline text-sm hover:text-amber-700">
                                        Forgot your password?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    className="bg-green-800 hover:bg-green-900 text-white px-4 py-4 border-none rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 mt-2 shadow-md hover:shadow-lg w-full"
                                >
                                    Sign In
                                </button>

                                <div className="flex flex-col gap-2 text-center mt-4">
                                    <Link to="/" className="text-green-800 no-underline flex items-center justify-center gap-1 text-sm hover:text-green-900">
                                        <span role="img" aria-label="home">🏡</span> Go to HomePage
                                    </Link>
                                    <Link to="/register" className="text-amber-600 no-underline flex items-center justify-center gap-1 text-sm hover:text-amber-700">
                                        Don't have an account? Register
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Login