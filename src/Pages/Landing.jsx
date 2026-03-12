import React from 'react'
import HeroParallax from '../Components/HeroParallax'
import WasteOverview from '../Components/WasteOverview'

import './landing.css'
import WasteCategories from '../Components/WasteCategories'
import AwarenessParallax from '../Components/AwarenessParallax'
import HowItWorks from '../Components/HowItWorks'
import Features from '../Components/Features'
import EnvironmentalImpact from '../Components/EnvironmentalImpact'
import CallToAction from '../Components/CallToAction'
import Header from '../Components/Header'



function Landing() {
    return (
        <div>

            <Header insideLanding/>

            <HeroParallax/>
            <WasteOverview/>
            <WasteCategories/>
            <AwarenessParallax/>
            <HowItWorks/>
            <Features/>
            <EnvironmentalImpact/>
            <CallToAction/>
          


        </div>
    )
}

export default Landing