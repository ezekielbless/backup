import React from 'react';
import { ThemeProvider } from "styled-components";
import GlobalStyles from "../styles/GlobalStyles";
import { dark } from "../styles/Themes";
import InquiryForm from '../components/InquiryForm';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const FontImport = styled.div`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
`;

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  color: #000000;
  font-family: 'Poppins', sans-serif;
`;

const Nav = styled.nav`
  width: 100%;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 48em) {
    padding: 1rem 1.5rem;
  }
`;

const NavContent = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
`;

const BackLink = styled(Link)`
  color: #D4AF37;
  text-decoration: none;
  font-size: 1rem;
  padding: 0.6rem 1.5rem;
  border-radius: 4px;
  font-weight: 700;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:before {
    content: '←';
    font-size: 1.1rem;
  }

  &:hover {
    background-color: #D4AF37;
    color: #000000;
    transform: translateX(-2px);
  }

  &:active {
    transform: translateX(0);
  }

  @media (max-width: 48em) {
    font-size: 0.9rem;
    padding: 0.5rem 1rem;
  }
`;

const InquiryPage = () => {
    return (
        <ThemeProvider theme={dark}>
            <GlobalStyles />
            <Container>
                <Nav>
                    <NavContent>
                        <BackLink to="/">Back to Home</BackLink>
                    </NavContent>
                </Nav>
                <InquiryForm />
            </Container>
        </ThemeProvider>
    );
};

export default InquiryPage;
