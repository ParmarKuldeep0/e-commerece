import React from 'react'
import HeroSlider from '../hero/hero'
import { DiscountMarquee } from '../ui/marquee'
import FestivalCarousel, { FestivalThemeCarousel } from '../ui/ItemsCarousel'
import TopDealsSection from '../ui/topDeals'
import TopDealsWithExchange from '../ui/topDealsWithExchange'

const home = () => {
  return (
    <> 
        <HeroSlider />
        <DiscountMarquee />
        <FestivalCarousel />
        <TopDealsSection />
        <TopDealsWithExchange />
    </>
  )
}

export default home
