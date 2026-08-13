import React from 'react'
import Hero from '../homecontent/Hero.jsx'
import Section1 from '../homecontent/Section1.jsx'
import Categories from '../homecontent/Categories.jsx'
import Section2 from '../homecontent/Section2.jsx'
import Section3 from '../homecontent/Section3.jsx'

const Home = () => {
  return (
    <div className='flex flex-col items-center'>
      <Hero />
      <Categories />
      <Section1 />
      <Section2 />
      <Section3 />
    </div>
  )
}

export default Home
