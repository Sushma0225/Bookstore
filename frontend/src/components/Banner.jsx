import React from 'react'
function Banner() {
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex'>
    <div className='w-1/2 mt-20'>
    <div className='space-y-12 mb-6'>
    <h1 className='text-4xl font-bold'>hello, welcome to the sushma Bookstore to learn and explore <span className='text-pink-500'>something new</span></h1>
    <p className='text-xl font-italic'>
      Our library is a welcoming space dedicated to learning, exploration, and knowledge. We offer a wide collection of books, journals, digital resources, and study materials for readers of all ages. With quiet reading areas, friendly staff, and easy book search and borrowing services, our goal is to make learning accessible and enjoyable for everyone. Whether you’re here for research, study, or simply to enjoy a good book, our library provides a peaceful environment designed to support your educational journey.</p>

      </div>
      <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
  </svg>
  <input type="email" placeholder="Enter your email" required />
</label>
<div className="validator-hint hidden">Enter valid email address</div>
<button className="btn btn-secondary ml-2">Secondary</button>
      </div>
     <div className='w-1/2'>
       <img src="/Book.png" className='w-130 h-130 ml-30' alt="Banner" />
    </div>
   </div>
    </>
  )
}

export default Banner