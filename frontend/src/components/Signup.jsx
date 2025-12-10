 import React, { useState } from 'react'
 
 function Signup() {
   const [name, setName] = useState('')
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const [confirmPassword, setConfirmPassword] = useState('')

   const handleSubmit = (e) => {
     e.preventDefault()
     if (password !== confirmPassword) {
       alert('Passwords do not match!')
       return
     }
     console.log('Signup submitted:', { name, email, password })
     setName('')
     setEmail('')
     setPassword('')
     setConfirmPassword('')
   }

   return (
     <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 pt-20 bg-pink">
       <div className="flex justify-center items-center min-h-screen">
         <div className="w-full max-w-md">
           <div className="bg-pink-100 rounded-lg shadow-md p-6">
             <h1 className="font-bold text-2xl mb-4 text-black">Sign Up</h1>
             <form onSubmit={handleSubmit} className="space-y-4">
               <div>
                 <label className="block text-sm font-medium mb-1">Name</label>
                 <input
                   type="text"
                   placeholder="Enter your name"
                   className="input input-bordered w-full"
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                   required
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-1">Email</label>
                 <input
                   type="email"
                   placeholder="Enter your email"
                   className="input input-bordered w-full"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   required
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-1">Password</label>
                 <input
                   type="password"
                   placeholder="Enter your password"
                   className="input input-bordered w-full"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   required
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-1">Confirm Password</label>
                 <input
                   type="password"
                   placeholder="Confirm your password"
                   className="input input-bordered w-full"
                   value={confirmPassword}
                   onChange={(e) => setConfirmPassword(e.target.value)}
                   required
                 />
               </div>
               <button type="submit" className="btn btn-primary w-full">
                 Sign Up
               </button>
             </form>
             <p className="text-center mt-4 text-black">
               Already have an account?{' '}
               <a href="/" className="text-pink-500 hover:underline">
                 Login here
               </a>
             </p>
           </div>
         </div>
       </div>
     </div>
   )
 }
 
 export default Signup