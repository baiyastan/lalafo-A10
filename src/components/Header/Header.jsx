import React from 'react'
import { Link } from "react-router-dom"
import { CiHeart } from "react-icons/ci";
import { FaCartPlus } from "react-icons/fa6";
import { RxAvatar } from "react-icons/rx";

function Header() {
  return (
    <div>
      Header
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/service">Service</Link>
      <div>
        <CiHeart />
        <FaCartPlus />
        <RxAvatar />
      </div>
    </div>
  )
}

export default Header
