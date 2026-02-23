import "locomotive-scroll/dist/locomotive-scroll.css";
import { AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { LocomotiveScrollProvider } from "react-locomotive-scroll";
import { ThemeProvider } from "styled-components";

import Loader from "../components/Loader";
import ScrollTriggerProxy from "../components/ScrollTriggerProxy";
import About from "../sections/About";
import Footer from "../sections/Footer";
import Home from "../sections/Home";
import Marquee from "../sections/Marquee";
import NewArrival from "../sections/NewArrival";
import Shop from "../sections/Shop";
import GlobalStyles from "../styles/GlobalStyles";
import { dark } from "../styles/Themes";
import { productAPI } from "../services/api";
import ProductList from "../components/ProductList";


const LandingPage = () => {
    const containerRef = useRef(null);
    const [Loaded, setLoaded] = useState(false);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        setTimeout(() => {
            setLoaded(true);
        }, 3000);
    }, []);

    useEffect(() => {
        if (Loaded) {
            productAPI.getAll().then((res) => {
                if (res.success) setProducts(res.data);
            });
        }
    }, [Loaded]);

    return (
        <>
            <GlobalStyles />
            <ThemeProvider theme={dark}>
                <LocomotiveScrollProvider
                    options={{
                        smooth: true,
                        smartphone: { smooth: true },
                        tablet: { smooth: true },
                    }}
                    watch={[Loaded]}
                    containerRef={containerRef}
                >
                    <main className="App" data-scroll-container ref={containerRef}>
                        <ScrollTriggerProxy />
                        <AnimatePresence>
                            {Loaded ? null : <Loader key="loader" />}
                            <ProductList products={products} />
                            <Home key="home" />
                            <About key="about" />
                            <Shop key="Shop" />
                            <Marquee key="marquee" />
                            <NewArrival key="new arrival" />

                            <Footer key="Footer" />
                        </AnimatePresence>
                    </main>
                </LocomotiveScrollProvider>
            </ThemeProvider>
        </>
    );
};

export default LandingPage;
