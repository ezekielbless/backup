import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import { customOrderAPI } from '../services/api';
import { dark } from '../styles/Themes';
import GlobalStyles from '../styles/GlobalStyles';

const FontImport = styled.div`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
`;

const Nav = styled.nav`
  width: 100%;
  padding: 1.5rem 2rem;
  font-family: 'Poppins', sans-serif;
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

const BackBtn = styled.button`
  background: transparent;
  color: #D4AF37;
  border: none;
  padding: 0.6rem 1.5rem;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 4px;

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

const Section = styled.section`
  min-height: calc(100vh - 80px);
  width: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background: linear-gradient(135deg, #f8f8f8 0%, #ffffff 100%);
  color: #000000;
  padding: 3rem 2rem;
  font-family: 'Poppins', sans-serif;
  font-family: 'Poppins', sans-serif;

  @media (max-width: 48em) {
    padding: 2rem 1rem;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #000000;
  letter-spacing: -0.5px;
  text-align: center;

  @media (max-width: 48em) {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }
`;

const Form = styled.form`
  width: 100%;
  max-width: 700px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background: #ffffff;
  padding: 2.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

  @media (max-width: 48em) {
    padding: 2rem 1.5rem;
    gap: 1.5rem;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;

  @media (max-width: 48em) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.95rem;
  font-weight: 700;
  color: #000000;
  text-transform: capitalize;
  letter-spacing: 0.3px;
`;

const Input = styled.input`
  padding: 1rem 0.5rem;
  background: transparent;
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
    border-bottom-color: #D4AF37;
    background-color: rgba(212, 175, 55, 0.02);
  }

  &:hover {
    border-bottom-color: #d0d0d0;
  }

  @media (max-width: 48em) {
    font-size: 16px;
  }
`;

const Select = styled.select`
  padding: 1rem 0.5rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid #e0e0e0;
  color: #000000;
  font-family: inherit;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;

  option {
    background: #ffffff;
    color: #000000;
  }

  &:focus {
    outline: none;
    border-bottom-color: #D4AF37;
    background-color: rgba(212, 175, 55, 0.02);
  }

  &:hover {
    border-bottom-color: #d0d0d0;
  }

  @media (max-width: 48em) {
    font-size: 16px;
  }
`;

const TextArea = styled.textarea`
  padding: 1rem 0.5rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid #e0e0e0;
  color: #000000;
  font-family: inherit;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  max-height: 300px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  line-height: 1.6;

  &::placeholder {
    color: #999999;
  }

  &:focus {
    outline: none;
    border-bottom-color: #D4AF37;
    background-color: rgba(212, 175, 55, 0.02);
  }

  &:hover {
    border-bottom-color: #d0d0d0;
  }

  @media (max-width: 48em) {
    font-size: 16px;
    min-height: 80px;
  }
`;

const SubmitButton = styled.button`
  padding: 1rem 2.5rem;
  background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
  color: #000000;
  border: none;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1rem;
  letter-spacing: 1px;
  border-radius: 4px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  margin-top: 1rem;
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
    padding: 0.9rem 2rem;
    font-size: 0.9rem;
    width: 100%;
  }
`;

const Message = styled.div`
  width: 100%;
  padding: 1rem 1.5rem;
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

const DesignPreview = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, rgba(212, 175, 55, 0.02) 100%);
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  transition: all 0.3s ease;
  
  img {
    width: 120px;
    height: 160px;
    object-fit: cover;
    border-radius: 4px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
  }

  h2 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #000000;
    margin: 0.5rem 0 0 0;
  }

  @media (max-width: 48em) {
    flex-direction: column;
    text-align: center;

    img {
      width: 100%;
      max-width: 200px;
      height: auto;
    }
  }
`;

const SectionHeading = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  margin: 1rem 0 0.8rem 0;
  color: #000000;
  letter-spacing: -0.3px;
  padding-bottom: 0.8rem;
  border-bottom: 2px solid #D4AF37;
`;

const ImageUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(212, 175, 55, 0.05);
  border: 1px dashed #D4AF37;
  border-radius: 8px;
`;

const UploadInputWrapper = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 48em) {
    flex-direction: column;
  }
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const UploadButton = styled.button`
  padding: 0.8rem 1.5rem;
  background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
  color: #000000;
  border: none;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  border-radius: 4px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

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

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(212, 175, 55, 0.3);

    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 48em) {
    width: 100%;
  }
`;

const ImagePreviewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  align-items: center;

  img {
    max-width: 200px;
    max-height: 200px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.2);
    object-fit: cover;
  }
`;

const RemoveImageButton = styled.button`
  padding: 0.6rem 1.2rem;
  background: #ffebee;
  color: #d32f2f;
  border: 1px solid #d32f2f;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    background: #d32f2f;
    color: #ffffff;
  }
`;

const DividerText = styled.div`
  text-align: center;
  color: #999999;
  font-size: 0.9rem;
  font-weight: 600;
  position: relative;
  margin: 0.5rem 0;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 40%;
    height: 1px;
    background: #d0d0d0;
  }

  &::before {
    left: 0;
  }

  &::after {
    right: 0;
  }
`;

const CustomizeDesignPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    // Get passed design state or set fallback for direct navigation
    const design = location.state?.design || {
        id: '',
        title: 'Custom Order (No specific design selected)',
        image: ''
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('');
    const [isError, setIsError] = useState(false);
    const [uploadedImage, setUploadedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = React.useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size must be less than 5MB');
                return;
            }
            
            setUploadedImage(file);
            const reader = new FileReader();
            reader.onload = (event) => {
                setImagePreview(event.target?.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setUploadedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('Submitting for review...');
        setIsError(false);

        const formData = new FormData(e.target);
        const orderData = {
            designId: design.id,
            designTitle: design.title,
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
            referenceImageURL: imagePreview || formData.get('referenceImageURL')
        };

        try {
            const response = await customOrderAPI.create(orderData);
            if (response.success) {
                setStatus('Order submitted successfully! We will review and get back to you soon.');
                e.target.reset();
                setTimeout(() => navigate('/customize'), 2000);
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
                <BackBtn onClick={() => navigate('/customize')}>Back to Gallery</BackBtn>
            </Nav>
            <Section>
                <Title>Customize Your Order</Title>

                <Form onSubmit={handleSubmit}>
                    {design.title && (
                        <DesignPreview>
                            {design.image && <img src={design.image} alt={design.title} />}
                            <div>
                                <Label>Selected Design:</Label>
                                <h2>{design.title}</h2>
                            </div>
                        </DesignPreview>
                    )}

                    <SectionHeading>Customer Details</SectionHeading>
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

                    <SectionHeading>Design Preferences</SectionHeading>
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

                    <SectionHeading>Custom Measurements (Optional)</SectionHeading>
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

                    <SectionHeading>Additional Details</SectionHeading>
                    <FormGroup>
                        <Label>Reference Image (Upload or URL)</Label>
                        <ImageUploadContainer>
                            <UploadInputWrapper>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                    <UploadButton type="button" onClick={handleUploadClick}>
                                        📷 Choose Image
                                    </UploadButton>
                                    <HiddenFileInput
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                    />
                                    <p style={{ fontSize: '0.85rem', color: '#666', margin: '0' }}>
                                        Max size: 5MB. Formats: JPG, PNG, GIF
                                    </p>
                                </div>
                                <DividerText>OR</DividerText>
                                <div style={{ flex: 1 }}>
                                    <Input 
                                        type="url" 
                                        name="referenceImageURL" 
                                        placeholder="Paste image URL here" 
                                        disabled={!!imagePreview}
                                        style={{ opacity: imagePreview ? 0.6 : 1 }}
                                    />
                                </div>
                            </UploadInputWrapper>
                            {imagePreview && (
                                <ImagePreviewContainer>
                                    <img src={imagePreview} alt="Uploaded reference" />
                                    <RemoveImageButton type="button" onClick={handleRemoveImage}>
                                        Remove Image
                                    </RemoveImageButton>
                                </ImagePreviewContainer>
                            )}
                        </ImageUploadContainer>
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

export default CustomizeDesignPage;
