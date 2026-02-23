import React from 'react';
import { ThemeProvider } from "styled-components";
import GlobalStyles from "../styles/GlobalStyles";
import { dark } from "../styles/Themes";
import InquiryForm from '../components/InquiryForm';
import Logo from '../components/Logo';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Nav = styled.nav`
  width: 100%;
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => props.theme.body};
`;

const BackLink = styled(Link)`
  color: ${props => props.theme.text};
  text-decoration: none;
  font-size: ${props => props.theme.fontlg};
  border: 1px solid ${props => props.theme.text};
  padding: 0.5rem 1rem;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.text};
    color: ${props => props.theme.body};
  }
`;

const InquiryPage = () => {
    return (
        <ThemeProvider theme={dark}>
            <GlobalStyles />
            <Nav>
                <Logo />
                <BackLink to="/">Back to Home</BackLink>
            </Nav>
            <InquiryForm />
        </ThemeProvider>
    );
};

export default InquiryPage;
