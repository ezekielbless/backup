import React, { useState, useEffect } from "react";
import styled from "styled-components";

import img1Default from "../assets/image/image 1.jpg";
import img2Default from "../assets/image/image 2.jpg";
import img3Default from "../assets/image/image 3.jpg";

const Section = styled.section`
  min-height: 100vh;
  width: 80vw;
  margin: 0 auto;

  position: relative;

  display: flex;
  @media (max-width: 48em) {
    width: 90vw;
  }

  @media (max-width: 30em) {
    width: 100vw;
  }
`;

const Left = styled.div`
  width: 50%;
  font-size: ${(props) => props.theme.fontlg};
  font-weight: 300;
  position: relative;
  z-index: 5;
  margin-top: 20%;

  @media (max-width: 64em) {
    width: 80%;

    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) !important;
    margin: 0 auto;

    padding: 2rem;
    font-weight: 600;

    backdrop-filter: blur(2px);
    background-color: ${(props) => `rgba(${props.theme.textRgba},0.4)`};
    border-radius: 20px;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontmd};
  }
  @media (max-width: 30em) {
    font-size: ${(props) => props.theme.fontsm};
    padding: 2rem;
    width: 70%;
  }
`;

const Right = styled.div`
  width: 50%;
  position: relative;

  img {
    width: 100%;
    height: auto;
  }

  .small-img-1 {
    width: 40%;
    position: absolute;
    right: 95%;
    bottom: 10%;
  }
  .small-img-2 {
    width: 40%;
    position: absolute;
    left: 80%;
    top: 30%;
  }
  @media (max-width: 64em) {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 100%;
      height: 100vh;
      object-fit: cover;
    }

    .small-img-1 {
      width: 30%;
      height: auto;
      left: 5%;
      bottom: 10%;
    }
    .small-img-2 {
      width: 30%;
      height: auto;

      position: absolute;
      left: 60%;
      bottom: 20%;
    }
  }
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontBig};
  font-family: "Kaushan Script";
  font-weight: 300;

  position: absolute;
  top: 1rem;
  left: 5%;
  z-index: 5;

  span {
    display: inline-block;
  }

  @media (max-width: 64em) {
    font-size: ${(props) => `calc(${props.theme.fontBig} - 5vw)`};
    top: 0;
    left: 0%;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxxxl};
  }
`;

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

const About = () => {
  const [images, setImages] = useState([img1Default, img2Default, img3Default]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/assets/about`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data.length > 0) {
          const fetchedImages = data.data.map(asset => asset.imageUrl);
          setImages(fetchedImages);
        }
      })
      .catch(err => console.error("Error fetching about images:", err));
  }, []);

  return (
    <Section id="fixed-target" className="about">
      <Title
        data-scroll
        data-scroll-speed="-2"
        data-scroll-direction="horizontal"
      >
        About Us
      </Title>
      <Left data-scroll data-scroll-sticky data-scroll-target="#fixed-target">
        We&apos;re a fashion couture studio based in Koforidua, Ghana. We create
        unique, tailor-made designs that will blow your mind — from Kaftans and
        Agbada to Vintage shirts, Trousers and more.
        Fashion is an ART that can not be grasped by everyone.
        <br />
        <br />
        We are very dedicated to crafting our products. We offer unique and
        creative pieces to a wide range of people across Ghana and beyond. Every
        stitch is made with love, care and precision — because you deserve
        nothing less than the best.
        <br />
        <br />
        Located at Koforidua, Okorase (State Housing Junction), we strive to
        build on our vision as a fashion label. We are always looking to create
        something amazing that fits everyone perfectly.
      </Left>

      <Right>
        <img width="400" height="600" src={images[0] || img1Default} alt="About Us" />
        <img
          width="400"
          height="600"
          className="small-img-1"
          src={images[1] || img2Default}
          alt="About Us"
          data-scroll
          data-scroll-speed="5"
        />
        <img
          width="400"
          height="600"
          className="small-img-2"
          src={images[2] || img3Default}
          alt="About Us"
          data-scroll
          data-scroll-speed="-2"
        />
      </Right>
    </Section>
  );
};

export default About;
