import React, { useState } from 'react';
import styled from 'styled-components';
import { inquiryAPI } from '../services/api';

const ACCENT_COLOR = '#D4AF37'; // Gold accent color

const Section = styled.section`
  min-height: 100vh;
  width: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: #ffffff;
  color: #000000;
  position: relative;
  z-index: 10;
  padding: 2rem 2rem;

  @media (max-width: 48em) {
    padding: 2rem 1rem;
  }
`;

const Container = styled.div`
  width: 100%;
  max-width: 550px;
  display: flex;
  flex-direction: column;
  gap: 0;
  background-color: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  height: fit-content;
`;

const HeaderSection = styled.div`
  width: 100%;
  background: linear-gradient(135deg, ${ACCENT_COLOR} 0%, #B8860B 100%);
  padding: 2rem 2rem;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  @media (max-width: 48em) {
    padding: 1.5rem 1.5rem;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
  letter-spacing: -0.5px;

  @media (max-width: 48em) {
    font-size: 1.6rem;
  }
`;

const Subtitle = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  line-height: 1.5;
  font-weight: 400;

  @media (max-width: 48em) {
    font-size: 0.85rem;
  }
`;

const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2rem 2rem;
  background-color: #ffffff;

  @media (max-width: 48em) {
    padding: 1.5rem 1.5rem;
    gap: 1.5rem;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @media (max-width: 48em) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
`;

const Label = styled.label`
  font-size: 0.95rem;
  font-weight: 700;
  color: #000000;
  text-transform: capitalize;
  letter-spacing: 0.3px;
  display: flex;
  align-items: center;
  gap: 0.4rem;

  ${props => props.required && `
    &::after {
      content: '*';
      color: ${ACCENT_COLOR};
      font-weight: 700;
    }
  `}
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Input = styled.input`
  padding: 1rem 0.5rem;
  background-color: transparent;
  border: none;
  border-bottom: 2px solid #e0e0e0;
  color: #000000;
  font-family: inherit;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: #999999;
  }

  &:focus {
    outline: none;
    border-bottom-color: ${ACCENT_COLOR};
    background-color: rgba(166, 21, 107, 0.02);
  }

  &:hover {
    border-bottom-color: #d0d0d0;
  }

  @media (max-width: 48em) {
    padding: 0.9rem 0.5rem;
    font-size: 16px;
  }
`;

const TextArea = styled.textarea`
  padding: 1rem 0.5rem;
  background-color: transparent;
  border: none;
  border-bottom: 2px solid #e0e0e0;
  color: #000000;
  font-family: inherit;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  max-height: 300px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  line-height: 1.6;

  &::placeholder {
    color: #999999;
  }

  &:focus {
    outline: none;
    border-bottom-color: ${ACCENT_COLOR};
    background-color: rgba(212, 175, 55, 0.02);
  }

  &:hover {
    border-bottom-color: #d0d0d0;
  }

  @media (max-width: 48em) {
    padding: 0.9rem 0.5rem;
    font-size: 16px;
    min-height: 100px;
  }
`;

const SubmitButton = styled.button`
  padding: 0.9rem 2rem;
  background: linear-gradient(135deg, ${ACCENT_COLOR} 0%, #B8860B 100%);
  color: #000000;
  border: none;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 1px;
  border-radius: 4px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  margin-top: 0.5rem;
  align-self: flex-start;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(212, 175, 55, 0.35);

    &::before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: 0 4px 10px rgba(212, 175, 55, 0.2);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 48em) {
    padding: 1rem 2rem;
    font-size: 0.95rem;
    width: 100%;
  }
`;

const FeedbackMessage = styled.div`
  width: 100%;
  padding: 1.2rem 1.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 1rem;
  animation: slideInUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 1rem;

  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  ${props => props.$error ? `
    background-color: #ffebee;
    border-left: 4px solid #d32f2f;
    color: #d32f2f;

    &::before {
      content: '✕';
      font-weight: bold;
      font-size: 1.3rem;
      color: #d32f2f;
    }
  ` : `
    background-color: #e8f5e9;
    border-left: 4px solid #388e3c;
    color: #388e3c;

    &::before {
      content: '✓';
      font-weight: bold;
      font-size: 1.3rem;
      color: #388e3c;
    }
  `}

  font-size: 0.95rem;
  font-weight: 500;
`;

const InquiryForm = () => {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    setIsError(false);

    const formData = {
      name: e.target.name.value.trim(),
      email: e.target.email.value.trim(),
      subject: e.target.subject.value.trim(),
      message: e.target.message.value.trim(),
    };

    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setIsError(true);
      setStatus('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setIsError(true);
      setStatus('Please enter a valid email address.');
      setLoading(false);
      return;
    }

    try {
      const response = await inquiryAPI.create(formData);
      if (response.success) {
        setStatus('Thank you for your inquiry! We will get back to you soon.');
        setIsError(false);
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
      <Container>
        <HeaderSection>
          <Title>Send Inquiry</Title>
          <Subtitle>We'd love to hear from you. Send us your questions or custom design requests.</Subtitle>
        </HeaderSection>

        <Form onSubmit={handleSubmit} noValidate>
          <FormRow>
            <FormGroup>
              <Label htmlFor="name" required>Full Name</Label>
              <InputWrapper>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email" required>Email</Label>
              <InputWrapper>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  required
                />
              </InputWrapper>
            </FormGroup>
          </FormRow>

          <FormGroup>
            <Label htmlFor="subject" required>Subject</Label>
            <InputWrapper>
              <Input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </InputWrapper>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="message" required>Message</Label>
            <InputWrapper>
              <TextArea
                id="message"
                name="message"
                placeholder="Tell us more about your inquiry..."
                required
              />
            </InputWrapper>
          </FormGroup>

          <SubmitButton type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Inquiry'}
          </SubmitButton>

          {status && (
            <FeedbackMessage $error={isError}>
              {status}
            </FeedbackMessage>
          )}
        </Form>
      </Container>
    </Section>
  );
};

export default InquiryForm;
