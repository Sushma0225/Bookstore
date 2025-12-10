import React from "react"
import list from "../list.json"
import Cards from "./Cards"
import { Link } from "react-router-dom"

function Course() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-20">
        <div className="text-center mt-10">
          <h1 className="font-bold text-3xl mb-4">We are delighted to have you <span className="text-pink-500">here!!</span></h1>
          <p className="text-gray-600 mb-4">Explore our wide range of courses and start your learning journey with us today.</p>
          <Link to="/">
            <button className="bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition duration-300">Back to Website</button>
          </Link>
          {list && list.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {list.map((item) => (
                <Cards key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <p className="text-center mt-8">No courses available</p>
          )}
        </div>
      </div>
    </>
  )
}

export default Course
