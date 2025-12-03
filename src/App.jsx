import React from "react";
import NavBar from "./components/navBar/NavBar";
import Hero from "./components/hero/Hero";
import Program from "./components/programs/Program";
import Title from "./components/title/Title";
import About from "./components/about/About";
import Campus from "./components/campus/Campus";
import Testimonials from "./components/testimonials/Testimonials";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";

const App = () =>{
    return (
        <div>
            <NavBar />
            <Hero />
            <div className="container">
                <Title  subTitle='Our PROGRAM' title ='What We Offer'/>
                <Program />
                <About />
                <Title  subTitle='Gallery' title ='Campus Photos'/>
                <Campus />
                <Title  subTitle='TESTIMONIALS' title ='What Students Says'/>
                <Testimonials />
                <Title  subTitle='Contac Us' title ='Get in Touch'/>
                <Contact />
                <Footer />
            </div>
            
        </div>
    )
}

export default App;