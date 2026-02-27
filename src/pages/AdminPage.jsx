import React from 'react';
import { ThemeProvider } from "styled-components";
import GlobalStyles from "../styles/GlobalStyles";
import { dark } from "../styles/Themes";
import AdminPanel from './AdminPanel';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Nav = styled.nav`
  width: 100%;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: flex-start;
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

const BackLink = styled(Link)`
  color: #D4AF37;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0.6rem 1.5rem;
  border-radius: 4px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;

  &:before {
    content: '←';
    margin-right: 0.5rem;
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

const AdminPage = () => {
    return (
        <ThemeProvider theme={dark}>
            <GlobalStyles />
            <Nav>
                <BackLink to="/">Back to Home</BackLink>
            </Nav>
            <AdminPanel />
        </ThemeProvider>
    );
};

export default AdminPage;
