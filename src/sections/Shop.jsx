import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import styled from "styled-components";

import img1Default from "../assets/image/image 1.jpg";
import img2Default from "../assets/image/image 14.jpg";
import img3Default from "../assets/image/image 3.jpg";
import img4Default from "../assets/image/image 5.jpg";
import img5Default from "../assets/image/image 7.jpg";
import img6Default from "../assets/image/image 9.jpg";
import img7Default from "../assets/image/image 6.jpg";
import img8Default from "../assets/image/image 11.jpg";
import img9Default from "../assets/image/image 13.jpg";
import img10Default from "../assets/image/image 4.jpg";

const Section = styled(motion.section)`
  min-height: 100vh;
  height: auto;
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;

  position: relative;
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontxxxl};
  font-family: "Kaushan Script";
  font-weight: 300;
  color: ${(props) => props.theme.text};
  text-shadow: 1px 1px 1px ${(props) => props.theme.body};

  position: absolute;
  top: 1rem;
  left: 5%;
  z-index: 11;

  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontxxl};
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxl};
  }
`;

const Left = styled.div`
  width: 35%;
  background-color: ${(props) => props.theme.body};
  color: ${(props) => props.theme.text};

  min-height: 100vh;
  z-index: 10;

  position: fixed;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;

  p {
    font-size: ${(props) => props.theme.fontlg};
    font-weight: 300;
    width: 80%;
    margin: 0 auto;
  }

  @media (max-width: 64em) {
    p {
      font-size: ${(props) => props.theme.fontmd};
    }
  }

  @media (max-width: 48em) {
    width: 40%;
    p {
      font-size: ${(props) => props.theme.fontsm};
    }
  }
  @media (max-width: 30em) {
    p {
      font-size: ${(props) => props.theme.fontxs};
    }
  }
`;
const Right = styled.div`
  position: absolute;
  left: 35%;
  padding-left: 30%;
  background-color: ${(props) => props.theme.grey};
  min-height: 100vh;

  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

const Item = styled(motion.div)`
  display: inline-block;
  width: 22rem;
  margin-right: 6rem;
  img {
    width: 100%;
    height: 30rem;
    object-fit: cover;
    object-position: top;
    cursor: pointer;
  }

  h1 {
    font-weight: 500;
    text-align: center;
    cursor: pointer;
  }

  @media (max-width: 48em) {
    width: 15rem;
  }
`;

const Product = ({ img, title = "" }) => {
  return (
    <Item>
      <img width="400" height="600" src={img} alt={title} />
      <h1>{title}</h1>
    </Item>
  );
};

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

const Shop = () => {
  gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);
  const Horizontalref = useRef(null);

  const [items, setItems] = useState([
    { imageUrl: img1Default, name: "African Print Suit" },
    { imageUrl: img2Default, name: "Ankara Ruffle Gown" },
    { imageUrl: img3Default, name: "Bandhgala Suit" },
    { imageUrl: img4Default, name: "Pinstripe Suit" },
    { imageUrl: img5Default, name: "Boys Crossover Suit" },
    { imageUrl: img6Default, name: "Boys Ankara Set" },
    { imageUrl: img7Default, name: "Senator Set" },
    { imageUrl: img8Default, name: "Senator Top" },
    { imageUrl: img9Default, name: "Agbada Set" },
    { imageUrl: img10Default, name: "Quilted Longcoat" },
  ]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/assets/shop`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data.length > 0) {
          setItems(data.data);
        }
      })
      .catch(err => console.error("Error fetching shop images:", err));
  }, []);

  useLayoutEffect(() => {
    let element = ref.current;
    let scrollingElement = Horizontalref.current;
    let pinWrapWidth = scrollingElement.offsetWidth;
    let t1 = gsap.timeline();

    setTimeout(() => {
      t1.to(element, {
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: `${pinWrapWidth} bottom`,
          scroller: ".App",
          scrub: 1,
          pin: true,
        },
        height: `${scrollingElement.scrollWidth}px`,
        ease: "none",
      });

      t1.to(scrollingElement, {
        scrollTrigger: {
          trigger: scrollingElement,
          start: "top top",
          end: `${pinWrapWidth} bottom`,
          scroller: ".App",
          scrub: 1,
        },
        x: -pinWrapWidth,
        ease: "none",
      });
      ScrollTrigger.refresh();
    }, 1000);
    ScrollTrigger.refresh();

    return () => {
      t1.kill();
      ScrollTrigger.kill();
    };
  }, [items]);

  return (
    <Section ref={ref} id="shop">
      <Title data-scroll data-scroll-speed="-1">
        New Collection
      </Title>
      <Left>
        <p>
          Our brand new collection is crafted right here in Koforidua, Ghana. We
          create our products using the finest quality materials — from premium
          cotton to lush fabrics sourced across West Africa. All products are
          made with precision and passion.
          <br /> <br />
          From Kaftans and Agbada to Vintage shirts, Trousers and exclusive
          Ankara pieces for both men and women — FredLine Couture has something
          for everyone. Visit us at Koforidua, Okorase and experience fashion
          like never before.
        </p>
      </Left>
      <Right data-scroll ref={Horizontalref}>
        {items.map((item, index) => (
          <Product key={index} img={item.imageUrl} title={item.name} />
        ))}
      </Right>
    </Section>
  );
};

export default Shop;
