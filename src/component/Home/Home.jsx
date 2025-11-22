import React from 'react';
import Navbar from './../Navbar/Navbar';
import Hero from '../Hero/Hero';
import Category from '../category/Category';
import Values from '../values/Values';
import Products from '../Products/Products';
import Footer from '../Footer/Footer';


const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <Category />
            <Values/>
            <Products/>
            <Footer/>

        </div >
    );
};

export default Home;