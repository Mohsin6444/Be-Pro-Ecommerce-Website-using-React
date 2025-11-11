import React from 'react'
import Navbar from '../../components/Navbar'
import Banner from '../home/components/Banner'
import Viewbanner from '../viewlist/components/Viewbanner'
import Company from '../../components/Company'
import Footer from '../../components/Footer'
import Collectionad from './components/Collectionad'
import Lifestylead from './components/Lifestylead'
import Newproduct from './components/Newproduct'

const Showlist = () => {
  return (
    <>
        <Viewbanner />
        <Lifestylead />
        <Collectionad />
        <Newproduct />
        <Company />
    </>
  )
}

export default Showlist
