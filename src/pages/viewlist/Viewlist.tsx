import React from 'react'
import Navbar from '../../components/Navbar'
import Viewlistitem from './components/Viewlistitem'
import Footer from '../../components/Footer'
import Company from '../../components/Company'
import Viewbanner from './components/Viewbanner'

const Viewlist = () => {
  return (
    <div>
      <Viewbanner />
      <Viewlistitem />
      <Company />
    </div>
  )
}

export default Viewlist
