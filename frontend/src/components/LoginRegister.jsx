import React from 'react';
import { useState, useEffect } from 'react';

const url = import.meta.env.VITE_API_URL

function SignUp() {
    const [unfilled, setShowError] = useState(false)
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        department: ''
    })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (formData.username && formData.password) {
            await fetch(`${url}/registerUser`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            const loginPayload = {
                username: formData.username,
                password: formData.username,
            }
            await fetch(`${url}/loginUser`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': '*/*',

                },
                body: JSON.stringify(loginPayload),
                credentials: 'include'

            })
        }
        else {
            setShowError(true)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="w-full grid grid-flow-row grid-rows-5 items-center min-w-md rounded-2xl min-h-8/10 bg-white p-6 shadow-2xl py-1 my-2">
            <label className="px-3 py-1 col-span-2 justify-items-stretch">
                Username:
                <input type='text' name='username' value={formData.username} onChange={handleChange} placeholder='Please enter a username' className="p-3 w-full border border-gray-300 rounded-sm" />
            </label>
            <label className="px-3 py-1 col-span-2 justify-items-stretch">
                Email:
                <input type='email' name='email' value={formData.email} onChange={handleChange} placeholder='Please enter your email for recovery purposes' className="p-3 w-full border border-gray-300 rounded-sm" />
            </label>
            <label className="px-3 py-1 col-span-2 min-h-4/10 max-h-full justify-items">
                Password:
                <input type='password' name='password' value={formData.password} onChange={handleChange} placeholder='Give yourself a password' className="p-3 w-full border border-gray-300 rounded-sm" />
            </label>
            <label className="px-3 py-1 col-span-2 justify-items-stretch max-h-full">
                Department:
                <select name='department' value={formData.department} onChange={handleChange} className="cursor-pointer p-4 justify-items-stretch w-full border border-gray-300 rounded-sm">
                    <option value='RSS'>RSS</option>
                    <option value='CSC'>CSC</option>
                    <option value='BSS'>BSS</option>
                </select>
            </label>
            <input type="submit" value="Sign Up" className="cursor-pointer min-h-0 py-2 justify-items-stretch border border-gray-300 rounded-sm col-span-2 bg-blue-400 text-white hover:bg-blue-700" />
            {unfilled && <label className='text-red-700 col-span-2'>All fields must be filled</label>}
        </form>
    );
};

function Login() {
    const [unfilled, setShowError] = useState(false)
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (formData.username && formData.password) {
            await fetch(`${url}/loginUser`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': '*/*',

                },
                body: JSON.stringify(formData),
                credentials: 'include'

            })
        }
        else {
            setShowError(true)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="w-full grid grid-flow-row grid-rows-3 items-center min-w-md rounded-2xl min-h-8/10 bg-white p-6 shadow-2xl py-1 my-2">
            <label className="px-3 py-1 col-span-2 justify-items-stretch">
                Username:
                <input type='text' name='username' value={formData.username} onChange={handleChange} placeholder='Please enter your username' className="p-3 w-full border border-gray-300 rounded-sm" />
            </label>
            <label className="px-3 py-1 col-span-2 min-h-4/10 max-h-full justify-items">
                Password:
                <input type='password' name='password' value={formData.password} onChange={handleChange} placeholder='Enter your password' className="p-3 w-full border border-gray-300 rounded-sm" />
            </label>

            <input type="submit" value="Login" className="cursor-pointer min-h-0 py-2 justify-items-stretch border border-gray-300 rounded-sm col-span-2 bg-blue-400 text-white hover:bg-blue-700" />
            {unfilled && <label className='text-red-700 col-span-2'>All fields must be filled</label>}
        </form>
    );
};

function LoginOrSignup() {
    const [hasAccount, setHasAccount] = useState(true)
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 p-4 backdrop-blur-sm ">
            <div className='relative w-full flex flex-col min-w-md max-w-4xl min-h-9/10 rounded-2xl bg-white p-6 shadow-2xl'>
                <div className='w-full grid grid-flow-col'>
                    <button onClick={() => {
                        setHasAccount(true)
                    }
                    } className='justify-self-start self-start text-lg bg-blue-400 hover:bg-blue-700 text-white font-bold py-2 px-10 rounded cursor-pointer'>Login</button>
                    <button onClick={() => {
                        setHasAccount(false)
                    }
                    } className='justify-self-end self-end px-10 py-2 font-bold text-xl bg-blue-400 text-white hover:bg-blue-700 rounded cursor-pointer'>Sign Up</button>

                </div>
                {hasAccount ? (
                    <Login />
                ) : (
                    <SignUp />
                )}

            </div>
        </div>
    );
}


export { SignUp, Login, LoginOrSignup };