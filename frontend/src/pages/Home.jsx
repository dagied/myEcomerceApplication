import React from 'react'
import Hero from '../components/Hero'
import LateastCollection from '../components/LateastCollection'
import BestSeller from '../components/BestSeller'
import ExchangePolicy from '../components/ExchangePolicy'
import Subscription from '../components/Subscription'


const Home = () => {
  return (
    <div>
      <Hero />
      <LateastCollection />
      <BestSeller />
      <ExchangePolicy />
      <Subscription />
    </div>
  )
}

export default Home