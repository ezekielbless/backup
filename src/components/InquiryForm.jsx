import React, { useState } from 'react';
import styled from 'styled-components';
import { inquiryAPI } from '../services/api';

const Section = styled.section`
  min-height: 100vh;
  width: 100vw;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: ${props => props.theme.body};
  color: ${props => props.theme.text};
  position: relative;
  z-index: 10;
`;

const Title = styled.h1`
  font-size: ${props => props.theme.fontxxl};
  font-family: 'Kaushan Script';
  font-weight: 300;
  margin-bottom: 2rem;
`;

const Form = styled.form`
  width: 50%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 48em) {
    width: 80%;
  }
`;

const Input = styled.input`
  padding: 1rem;
  background: transparent;
  border: 1px solid ${props => props.theme.text};
  color: ${props => props.theme.text};
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => `rgba(${props.theme.textRgba}, 0.5)`};
  }
`;

const TextArea = styled.textarea`
  padding: 1rem;
  background: transparent;
  border: 1px solid ${props => props.theme.text};
  color: ${props => props.theme.text};
  font-family: inherit;
  min-height: 150px;

  &:focus {
    outline: none;
    border-color: ${props => `rgba(${props.theme.textRgba}, 0.5)`};
  }
`;

const SubmitButton = styled.button`
  padding: 1rem 2rem;
  background-color: ${props => props.theme.text};
  color: ${props => props.theme.body};
  border: none;
  cursor: pointer;
  font-weight: 600;
  text-transform: uppercase;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Message = styled.p`
  margin-top: 1rem;
  color: ${props => props.$error ? '#ff4d4d' : '#4BB543'};
`;

const InquiryForm = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Sending...');
    setIsError(false);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      const response = await inquiryAPI.create(formData);
      if (response.success) {
        setStatus('Thank you for your inquiry! We will get back to you soon.');
        e.target.reset();
      } else {
        setIsError(true);
        setStatus(response.error || 'Failed to send inquiry. Please try again.');
      }
    } catch (error) {
      setIsError(true);
      setStatus('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="inquiry">
      <Title>Send an Inquiry</Title>
      <Form onSubmit={handleSubmit}>
        <Input type="text" name="name" placeholder="Your Name" required />
        <Input type="email" name="email" placeholder="Your Email" required />
        <Input type="text" name="subject" placeholder="Subject" required />
        <TextArea name="message" placeholder="Your Message" required />
        <SubmitButton type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Submit Inquiry'}
        </SubmitButton>
      </Form>
      {status && <Message $error={isError}>{status}</Message>}
    </Section>
  );
};

export default InquiryForm;
