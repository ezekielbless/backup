import { motion } from 'framer-motion';
import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 6;

  width: 100%;
  width: fit-content;

  a {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-decoration: none;
  }
`;

const Brand = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const MainText = styled(motion.span)`
  font-family: 'Kaushan Script', cursive;
  font-size: 2rem;
  color: #c9a84c;
  letter-spacing: 2px;
  line-height: 1;
  text-shadow: 0 0 10px rgba(201, 168, 76, 0.4);

  @media (max-width: 40em) {
    font-size: 1.5rem;
  }
`;

const SubText = styled(motion.span)`
  font-size: 0.65rem;
  color: ${(props) => props.theme.text};
  letter-spacing: 6px;
  text-transform: uppercase;
  font-weight: 400;
  margin-top: -2px;
  padding-left: 2px;
`;

const textVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.5,
      delay: 3,
      ease: 'easeInOut',
    },
  },
};

const subVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1.5,
      delay: 4,
      ease: 'easeInOut',
    },
  },
};

const Logo = () => {
  return (
    <Container>
      <Link to="/">
        <Brand>
          <MainText variants={textVariants} initial="hidden" animate="visible">
            FredLine
          </MainText>
          <SubText variants={subVariants} initial="hidden" animate="visible">
            Couture
          </SubText>
        </Brand>
      </Link>
    </Container>
  );
};

export default Logo;
