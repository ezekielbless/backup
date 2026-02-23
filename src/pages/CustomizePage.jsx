import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import { customOrderAPI } from '../services/api';
import Logo from '../components/Logo';
import { dark } from '../styles/Themes';
import GlobalStyles from '../styles/GlobalStyles';

const Nav = styled.nav`
  width: 100%;
  padding: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${props => props.theme.body};
`;

const BackBtn = styled.button`
  background: transparent;
  color: ${props => props.theme.text};
  border: 1px solid ${props => props.theme.text};
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: ${props => props.theme.fontlg};
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.text};
    color: ${props => props.theme.body};
  }
`;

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
  padding: 4rem 2rem;
`;

const Title = styled.h1`
  font-size: ${props => props.theme.fontxxl};
  font-family: 'Kaushan Script';
  font-weight: 300;
  margin-bottom: 2rem;
`;

const Form = styled.form`
  width: 60%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 64em) {
    width: 80%;
  }
  @media (max-width: 48em) {
    width: 95%;
  }
`;

const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;

  > * {
    flex: 1;
    min-width: 200px;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: ${props => props.theme.fontmd};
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

const Select = styled.select`
  padding: 1rem;
  background: ${props => props.theme.body};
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
  min-height: 120px;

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
  margin-top: 1rem;

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const Message = styled.p`
  margin-top: 1rem;
  color: ${props => props.$error ? '#ff4d4d' : '#4BB543'};
  font-weight: bold;
`;

const DesignPreview = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  border: 1px solid ${props => `rgba(${props.theme.textRgba}, 0.3)`};
  
  img {
    width: 100px;
    height: 150px;
    object-fit: cover;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const CustomizePage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    // Get passed design state or set fallback for direct navigation
    const design = location.state?.design || {
        id: '',
        name: 'Custom Order (No specific design selected)',
        image: ''
    };

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');
    const [isError, setIsError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('Submitting for review...');
        setIsError(false);

        const formData = new FormData(e.target);
        const orderData = {
            designId: design.id,
            designTitle: design.name,
            customerName: formData.get('customerName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            selectedColor: formData.get('selectedColor'),
            size: formData.get('size'),
            fabricType: formData.get('fabricType'),
            measurements: {
                chest: formData.get('chest'),
                waist: formData.get('waist'),
                hip: formData.get('hip'),
                length: formData.get('length'),
            },
            customNotes: formData.get('customNotes'),
            referenceImageURL: formData.get('referenceImageURL')
        };

        try {
            const response = await customOrderAPI.create(orderData);
            if (response.success) {
                setStatus('Order submitted successfully! We will review and get back to you soon.');
                e.target.reset();
            } else {
                setIsError(true);
                setStatus(response.error || 'Failed to submit order. Please try again.');
            }
        } catch (error) {
            setIsError(true);
            setStatus('An error occurred. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ThemeProvider theme={dark}>
            <GlobalStyles />
            <Nav>
                <Logo />
                <BackBtn onClick={() => navigate('/')}>Back to Gallery</BackBtn>
            </Nav>
            <Section>
                <Title>Customize Your Order</Title>

                <Form onSubmit={handleSubmit}>
                    {design.name && (
                        <DesignPreview>
                            {design.image && <img src={design.image} alt={design.name} />}
                            <div>
                                <Label>Selected Design:</Label>
                                <h2>{design.name}</h2>
                            </div>
                        </DesignPreview>
                    )}

                    <Title as="h3" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: 'inherit' }}>Customer Details</Title>
                    <Row>
                        <FormGroup>
                            <Label>Full Name *</Label>
                            <Input type="text" name="customerName" required />
                        </FormGroup>
                        <FormGroup>
                            <Label>Email Address *</Label>
                            <Input type="email" name="email" required />
                        </FormGroup>
                        <FormGroup>
                            <Label>Phone Number *</Label>
                            <Input type="tel" name="phone" required />
                        </FormGroup>
                    </Row>

                    <Title as="h3" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', marginTop: '1rem', fontFamily: 'inherit' }}>Design Preferences</Title>
                    <Row>
                        <FormGroup>
                            <Label>Preferred Color</Label>
                            <Input type="text" name="selectedColor" placeholder="e.g. Navy Blue, Emerald Green" />
                        </FormGroup>
                        <FormGroup>
                            <Label>Select Size *</Label>
                            <Select name="size" required>
                                <option value="">-- Select Size --</option>
                                <option value="S">Small (S)</option>
                                <option value="M">Medium (M)</option>
                                <option value="L">Large (L)</option>
                                <option value="XL">Extra Large (XL)</option>
                                <option value="Custom">Custom Size (Fill measurements below)</option>
                            </Select>
                        </FormGroup>
                        <FormGroup>
                            <Label>Fabric Preference</Label>
                            <Select name="fabricType">
                                <option value="">-- Any --</option>
                                <option value="Cotton">Cotton</option>
                                <option value="Linen">Linen</option>
                                <option value="Silk">Silk</option>
                                <option value="Ankara">Ankara</option>
                                <option value="Wool">Wool</option>
                            </Select>
                        </FormGroup>
                    </Row>

                    <Title as="h3" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', marginTop: '1rem', fontFamily: 'inherit' }}>Custom Measurements (Optional)</Title>
                    <Row>
                        <FormGroup>
                            <Label>Chest (inches/cm)</Label>
                            <Input type="text" name="chest" placeholder="e.g. 40 in" />
                        </FormGroup>
                        <FormGroup>
                            <Label>Waist (inches/cm)</Label>
                            <Input type="text" name="waist" placeholder="e.g. 34 in" />
                        </FormGroup>
                        <FormGroup>
                            <Label>Hip (inches/cm)</Label>
                            <Input type="text" name="hip" placeholder="e.g. 42 in" />
                        </FormGroup>
                        <FormGroup>
                            <Label>Length (inches/cm)</Label>
                            <Input type="text" name="length" placeholder="e.g. 60 in" />
                        </FormGroup>
                    </Row>

                    <Title as="h3" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', marginTop: '1rem', fontFamily: 'inherit' }}>Additional Details</Title>
                    <FormGroup>
                        <Label>Reference Image URL (Optional)</Label>
                        <Input type="url" name="referenceImageURL" placeholder="Link to an image if you have a specific reference" />
                    </FormGroup>
                    <FormGroup>
                        <Label>Custom Modification Notes</Label>
                        <TextArea name="customNotes" placeholder="Any specific tweaks from the original design? (e.g. 'Make it long sleeve', 'Remove the breast pocket')" />
                    </FormGroup>

                    <SubmitButton type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit for Review'}
                    </SubmitButton>

                    {status && <Message $error={isError}>{status}</Message>}
                </Form>
            </Section>
        </ThemeProvider>
    );
};

export default CustomizePage;
