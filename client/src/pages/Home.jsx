import React from 'react';
import { Helmet } from 'react-helmet-async';

// Sections
import Hero from '../components/sections/Hero';
import ServicesOverview from '../components/sections/ServicesOverview';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

const Home = () => {
    return (
        <>
            <Helmet>
                <title>MsFarm Services | Solar & Industrial Maintenance</title>
                <meta name="description" content="MsFarm provides professional solar module cleaning, grass cutting, and industrial construction services. Maximize your solar plant efficiency today." />
            </Helmet>

            <Hero />
            <ServicesOverview />
            <WhyChooseUs />
            <Testimonials />
            <CTA />
        </>
    );
};

export default Home;
