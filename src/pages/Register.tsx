import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SignUp from '../assets/sign-up.svg'
import { Link } from 'react-router'

type RegisterFormValues = {
    first_name: string
    last_name: string
    email: string
    phone_number: string
    password: string
}

const Register: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-4 px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl overflow-hidden w-full max-w-6xl shadow-2xl">
                    {/* Form Section */}
                    <div className="flex items-center justify-center p-8">
                        <div className="w-full max-w-96 bg-white rounded-2xl p-8">
                            <div className="text-center mb-6">
                                <h2 className="text-3xl font-bold text-green-800 mb-1">
                                    Join Mathe's EATERY
                                </h2>
                                <p className="text-gray-500 text-base">
                                    Create your account
                                </p>
                            </div>

                            <form className="flex flex-col gap-5">
                                {/* First Row - First Name & Last Name */}
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-1.5"
                                            htmlFor="first_name"
                                        >
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            id="first_name"
                                            name="first_name"
                                            placeholder="First Name"
                                            className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label
                                            className="block text-sm font-medium text-gray-700 mb-1.5"
                                            htmlFor="last_name"
                                        >
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            id="last_name"
                                            name="last_name"
                                            placeholder="Last Name"
                                            className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                        />
                                    </div>
                                </div>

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
                                        placeholder="Email address"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                </div>

                                {/* Phone Number Field */}
                                <div>
                                    <label
                                        className="block text-sm font-medium text-gray-700 mb-1.5"
                                        htmlFor="phone_number"
                                    >
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone_number"
                                        name="phone_number"
                                        placeholder="Phone Number"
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
                                        placeholder="Password"
                                        className="w-full px-3 py-3 border border-gray-300 rounded-lg text-sm bg-transparent transition-all duration-300 outline-none focus:border-green-800 focus:ring-2 focus:ring-green-100"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="bg-green-800 hover:bg-green-900 text-white px-4 py-4 border-none rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 mt-2 shadow-md hover:shadow-lg w-full"
                                >
                                    Create Account
                                </button>

                                <div className="flex flex-col gap-2 text-center mt-4">
                                    <Link to="/" className="text-green-800 no-underline flex items-center justify-center gap-1 text-sm hover:text-green-900">
                                        <span role="img" aria-label="home">🏡</span> Go to HomePage
                                    </Link>
                                    <Link to="/login" className="text-amber-600 no-underline flex items-center justify-center gap-1 text-sm hover:text-amber-700">
                                        Already have an account? Login
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                    {/* Image Section */}
                    <div className="flex items-center justify-center bg-blue-50 p-8">
                        <img
                            src={SignUp}
                            alt="Register"
                            className="w-full max-w-96 rounded-2xl h-auto"
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Register