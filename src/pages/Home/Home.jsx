import React from 'react';
import Hero from '../../components/HomePage/Hero';
import Features from '../../components/HomePage/Features';
import Services from '../../components/HomePage/Services';
import Roadmap from '../../components/HomePage/Roadmap';
// import CryptoPrice from '../../components/HomePage/CryptoPrice';
import PaymentSection from '../../components/HomePage/PaymentSection';
import ContactSupport from '../../components/HomePage/ContactSupport';

const Home = () => {
    return (
        <div>
            <Hero />
            <PaymentSection/>
            {/* <CryptoPrice/> */}
            <Features />
            <Services />
            <Roadmap />
            <ContactSupport/>
        </div>
    );
};

export default Home;