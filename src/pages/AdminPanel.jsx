import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { ThemeProvider } from 'styled-components';
import { motion } from 'framer-motion';
import { inquiryAPI, customOrderAPI } from '../services/api';
import AdminGalleryUpload from '../components/AdminGalleryUpload';
import { dark } from '../styles/Themes';
import GlobalStyles from '../styles/GlobalStyles';

const FontImport = styled.div`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
`;

const Container = styled.div`
  min-height: calc(100vh - 80px);
  width: 100%;
  background: linear-gradient(135deg, #f8f8f8 0%, #ffffff 100%);
  color: #000000;
  padding: 2rem;
  font-family: 'Poppins', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 48em) {
    padding: 1rem;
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

const TabContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const Tab = styled.button`
  padding: 0.7rem 1.5rem;
  background-color: ${props => props.active ? '#D4AF37' : 'transparent'};
  color: ${props => props.active ? '#000000' : '#000000'};
  border: 2px solid #D4AF37;
  cursor: pointer;
  font-weight: ${props => props.active ? '700' : '600'};
  font-size: 0.95rem;
  letter-spacing: 0.3px;
  border-radius: 4px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: #D4AF37;
    color: #000000;
    transform: translateY(-2px);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
`;

const Card = styled.div`
  border: 1px solid #e0e0e0;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  &:hover {
    border-color: #D4AF37;
    box-shadow: 0 8px 20px rgba(212, 175, 55, 0.15);
  }
`;

const ImagePreview = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const Input = styled.input`
  padding: 0.7rem 0.5rem;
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
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const Button = styled.button`
  padding: 0.8rem 1.5rem;
  flex: 1;
  border: none;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  border-radius: 4px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background-color: ${props => {
    if (props.danger) return '#ff4d4d';
    if (props.success) return '#4BB543';
    if (props.warning) return '#D4AF37';
    return '#D4AF37';
  }};
  color: ${props => (props.warning || (!props.danger && !props.success)) ? '#000000' : '#ffffff'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
`;

const FileInputWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const FileInput = styled.input`
  display: none;
`;

const FileInputLabel = styled.label`
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
  color: #000000;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 6px rgba(212, 175, 55, 0.15);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.25);
  }

  &:active {
    transform: translateY(0);
  }
`;

const UploadMethodWrapper = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 1rem;
  background: rgba(212, 175, 55, 0.05);
  border-radius: 6px;
  align-items: center;

  label {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
    font-weight: 600;
    color: #000000;
    transition: all 0.3s ease;
    margin: 0;

    input[type="radio"] {
      cursor: pointer;
      width: 18px;
      height: 18px;
      accent-color: #D4AF37;
    }

    &:hover {
      color: #D4AF37;
    }
  }
`;

const PreviewContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  flex-wrap: wrap;
`;

const ImagePreviewBox = styled.div`
  width: 120px;
  height: 120px;
  border: 2px solid #D4AF37;
  border-radius: 6px;
  overflow: hidden;
  background: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  p {
    color: #999;
    font-size: 0.8rem;
    text-align: center;
  }
`;

const FormRowAssets = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: flex-end;
`;

const FormGroupAssets = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  flex: 1;
  min-width: 200px;
`;

const LabelAssets = styled.label`
  font-size: 0.9rem;
  font-weight: 700;
  color: #000000;
`;

const FileNameDisplay = styled.span`
  display: block;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #666666;
  word-break: break-word;
  font-weight: 500;
`;

const InquiryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #D4AF37;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
`;

const Badge = styled.span`
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  background-color: ${props => {
        switch (props.status) {
            case 'Unread':
            case 'Pending': return '#D4AF37';
            case 'Read': return '#3498db';
            case 'Replied':
            case 'Approved': return '#4BB543';
            case 'Rejected': return '#ff4d4d';
            default: return '#D4AF37';
        }
    }};
  color: ${props => (props.status === 'Unread' || props.status === 'Pending') ? '#000000' : '#ffffff'};
`;

const InquiryDetail = styled.div`
  p {
    margin: 0.2rem 0;
    font-size: 0.9rem;
  }
  strong {
    font-weight: 600;
  }
`;

const InquiryMessage = styled.p`
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(212, 175, 55, 0.08);
  border-left: 4px solid #D4AF37;
  border-radius: 4px;
  font-size: 0.95rem;
  line-height: 1.6;
  white-space: pre-wrap;
  color: #333333;
`;

const CustomOrderDetails = styled.div`
  margin-top: 1rem;
  padding: 1.5rem;
  background: rgba(212, 175, 55, 0.08);
  border-left: 4px solid #D4AF37;
  border-radius: 4px;
  font-size: 0.9rem;

  h4 {
    margin-bottom: 0.8rem;
    color: #000000;
    font-weight: 700;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #D4AF37;
  }

  p {
    margin: 0.4rem 0;
    color: #333333;
  }
`;

const ReferenceImageContainer = styled.div`
  margin-top: 0.8rem;
  padding-top: 0.8rem;
  border-top: 1px dashed #D4AF37;

  h5 {
    color: #000000;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  img {
    max-width: 100%;
    height: auto;
    max-height: 200px;
    border-radius: 4px;
    border: 1px solid #D4AF37;
    margin-top: 0.5rem;
    cursor: pointer;

    &:hover {
      box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
    }
  }

  a {
    color: #D4AF37;
    text-decoration: none;
    font-weight: 600;
    display: inline-block;
    margin-top: 0.5rem;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const AdminNoteArea = styled.textarea`
  width: 100%;
  padding: 0.8rem 0.5rem;
  margin-top: 0.5rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid #e0e0e0;
  color: #000000;
  font-family: inherit;
  min-height: 80px;
  resize: vertical;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 1rem;

  &:focus {
    outline: none;
    border-bottom-color: #D4AF37;
    background-color: rgba(212, 175, 55, 0.02);
  }

  &::placeholder {
    color: #999999;
  }
`;

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('about');
    const [assets, setAssets] = useState([]);
    const [inquiries, setInquiries] = useState([]);
    const [customOrders, setCustomOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState('All');
    const [uploadMethod, setUploadMethod] = useState('url');
    const [selectedFile, setSelectedFile] = useState(null);
    const [filePreview, setFilePreview] = useState(null);

    useEffect(() => {
        if (activeTab === 'inquiries') {
            fetchInquiries();
        } else if (activeTab === 'custom-orders') {
            fetchCustomOrders();
        } else {
            fetchAssets();
        }
    }, [activeTab]);

    const fetchAssets = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/assets/${activeTab}`);
            const data = await response.json();
            if (data.success) {
                setAssets(data.data);
            }
        } catch (error) {
            console.error('Error fetching assets:', error);
        }
        setLoading(false);
    };

    const fetchInquiries = async () => {
        setLoading(true);
        try {
            const response = await inquiryAPI.getAll();
            if (response.success) {
                setInquiries(response.data);
            }
        } catch (error) {
            console.error('Error fetching inquiries:', error);
        }
        setLoading(false);
    };

    const fetchCustomOrders = async () => {
        setLoading(true);
        try {
            const response = await customOrderAPI.getAll();
            if (response.success) {
                setCustomOrders(response.data);
            }
        } catch (error) {
            console.error('Error fetching custom orders:', error);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this image?')) return;
        try {
            const response = await fetch(`${API_BASE_URL}/assets/${id}`, { method: 'DELETE' });
            const data = await response.json();
            if (data.success) {
                fetchAssets();
            }
        } catch (error) {
            console.error('Error deleting asset:', error);
        }
    };

    const handleUpdate = async (id, updatedData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData),
            });
            const data = await response.json();
            if (data.success) {
                fetchAssets();
            }
        } catch (error) {
            console.error('Error updating asset:', error);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        let imageData;

        if (uploadMethod === 'url') {
            imageData = formData.get('imageUrl');
        } else if (uploadMethod === 'file' && selectedFile) {
            imageData = filePreview;
        } else {
            alert('Please select an image');
            return;
        }

        const newAsset = {
            section: activeTab,
            imageUrl: imageData,
            name: formData.get('name'),
        };

        try {
            const response = await fetch(`${API_BASE_URL}/assets`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newAsset),
            });
            const data = await response.json();
            if (data.success) {
                e.target.reset();
                setSelectedFile(null);
                setFilePreview(null);
                setUploadMethod('url');
                fetchAssets();
            }
        } catch (error) {
            console.error('Error adding asset:', error);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onload = (event) => {
                setFilePreview(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const updateInquiryStatus = async (id, status) => {
        try {
            const response = await inquiryAPI.update(id, { status });
            if (response.success) {
                fetchInquiries();
            }
        } catch (error) {
            console.error('Error updating inquiry status:', error);
        }
    };

    const deleteInquiry = async (id) => {
        if (!window.confirm('Are you sure you want to delete this inquiry?')) return;
        try {
            const response = await inquiryAPI.delete(id);
            if (response.success) {
                fetchInquiries();
            }
        } catch (error) {
            console.error('Error deleting inquiry:', error);
        }
    };

    const updateCustomOrderStatus = async (id, status, adminResponse) => {
        try {
            const response = await customOrderAPI.updateStatus(id, { status, adminResponse });
            if (response.success) {
                fetchCustomOrders();
                if (status) alert(`Order marked as ${status}`);
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const deleteCustomOrder = async (id) => {
        if (!window.confirm('Delete this custom order request?')) return;
        try {
            const response = await customOrderAPI.delete(id);
            if (response.success) {
                fetchCustomOrders();
            }
        } catch (error) {
            console.error('Error deleting order:', error);
        }
    };

    const renderAssets = () => (
        <>
            <form onSubmit={handleAdd} style={{ marginBottom: '2rem' }}>
                {/* Upload Method Toggle */}
                <UploadMethodWrapper>
                    <label>
                        <input
                            type="radio"
                            value="url"
                            checked={uploadMethod === 'url'}
                            onChange={(e) => {
                                setUploadMethod(e.target.value);
                                setSelectedFile(null);
                                setFilePreview(null);
                            }}
                        />
                        Upload from URL
                    </label>
                    <label>
                        <input
                            type="radio"
                            value="file"
                            checked={uploadMethod === 'file'}
                            onChange={(e) => {
                                setUploadMethod(e.target.value);
                            }}
                        />
                        Upload from Computer
                    </label>
                </UploadMethodWrapper>

                {/* Image Input Section */}
                <div style={{ marginTop: '1.5rem' }}>
                    {uploadMethod === 'url' ? (
                        <FormGroupAssets>
                            <LabelAssets>Image URL</LabelAssets>
                            <Input
                                name="imageUrl"
                                placeholder="Enter image URL"
                                required
                                style={{ flex: 1 }}
                            />
                        </FormGroupAssets>
                    ) : (
                        <FormGroupAssets>
                            <LabelAssets>Choose Image File</LabelAssets>
                            <FileInputWrapper>
                                <FileInput
                                    type="file"
                                    id="fileInput"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                />
                                <FileInputLabel htmlFor="fileInput">
                                    Choose Image
                                </FileInputLabel>
                            </FileInputWrapper>
                            {selectedFile && (
                                <FileNameDisplay>
                                    Selected: {selectedFile.name}
                                </FileNameDisplay>
                            )}
                            {filePreview && (
                                <ImagePreviewBox>
                                    <img src={filePreview} alt="Preview" />
                                </ImagePreviewBox>
                            )}
                        </FormGroupAssets>
                    )}
                </div>

                {/* Name Input (for shop and new-arrival) */}
                {(activeTab === 'shop' || activeTab === 'new-arrival') && (
                    <FormGroupAssets style={{ marginTop: '1rem' }}>
                        <LabelAssets>Image Name</LabelAssets>
                        <Input
                            name="name"
                            placeholder="Image Name"
                            style={{ flex: 1 }}
                        />
                    </FormGroupAssets>
                )}

                {/* Submit Button */}
                <div style={{ marginTop: '1.5rem' }}>
                    <Button type="submit">Add Image</Button>
                </div>
            </form>

            {/* Assets Grid */}
            <Grid>
                {assets.map((asset) => (
                    <Card key={asset._id}>
                        <ImagePreview src={asset.imageUrl} alt={asset.name} />
                        {(activeTab === 'shop' || activeTab === 'new-arrival') && (
                            <Input
                                defaultValue={asset.name}
                                onBlur={(e) => handleUpdate(asset._id, { name: e.target.value })}
                                placeholder="Edit Name"
                            />
                        )}
                        <Input
                            defaultValue={asset.imageUrl}
                            onBlur={(e) => handleUpdate(asset._id, { imageUrl: e.target.value })}
                            placeholder="Replace Image URL"
                        />
                        <Button danger onClick={() => handleDelete(asset._id)}>Delete</Button>
                    </Card>
                ))}
            </Grid>
        </>
    );

    const renderInquiries = () => (
        <Grid>
            {inquiries.length === 0 ? <p>No inquiries found.</p> : inquiries.map((inq) => (
                <Card key={inq._id} $unread={inq.status === 'Unread'}>
                    <InquiryHeader>
                        <strong>{inq.subject}</strong>
                        <Badge status={inq.status}>{inq.status}</Badge>
                    </InquiryHeader>
                    <InquiryDetail>
                        <p><strong>From:</strong> {inq.name}</p>
                        <p><strong>Email:</strong> {inq.email}</p>
                        <p><strong>Date:</strong> {new Date(inq.createdAt).toLocaleDateString()} {new Date(inq.createdAt).toLocaleTimeString()}</p>
                    </InquiryDetail>
                    <InquiryMessage>{inq.message}</InquiryMessage>

                    <ButtonGroup>
                        {inq.status !== 'Read' && (
                            <Button onClick={() => updateInquiryStatus(inq._id, 'Read')}>Mark Read</Button>
                        )}
                        {inq.status !== 'Unread' && (
                            <Button warning onClick={() => updateInquiryStatus(inq._id, 'Unread')}>Mark Unread</Button>
                        )}
                        {inq.status !== 'Replied' && (
                            <Button success onClick={() => updateInquiryStatus(inq._id, 'Replied')}>Mark Replied</Button>
                        )}
                        <Button danger onClick={() => deleteInquiry(inq._id)}>Delete</Button>
                    </ButtonGroup>
                </Card>
            ))}
        </Grid>
    );

    const renderCustomOrders = () => {
        const filtered = filterStatus === 'All'
            ? customOrders
            : customOrders.filter(o => o.status === filterStatus);

        return (
            <>
                <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span>Filter:</span>
                    <Tab active={filterStatus === 'All'} onClick={() => setFilterStatus('All')}>All</Tab>
                    <Tab active={filterStatus === 'Pending'} onClick={() => setFilterStatus('Pending')}>Pending</Tab>
                    <Tab active={filterStatus === 'Approved'} onClick={() => setFilterStatus('Approved')}>Approved</Tab>
                    <Tab active={filterStatus === 'Rejected'} onClick={() => setFilterStatus('Rejected')}>Rejected</Tab>
                </div>
                <Grid>
                    {filtered.length === 0 ? <p>No {filterStatus.toLowerCase()} custom orders found.</p> : filtered.map((order) => (
                        <Card key={order._id} $unread={order.status === 'Pending'}>
                            <InquiryHeader>
                                <strong>{order.designTitle}</strong>
                                <Badge status={order.status}>
                                    {order.status}
                                </Badge>
                            </InquiryHeader>
                            <InquiryDetail>
                                <p><strong>Customer:</strong> {order.customerName}</p>
                                <p><strong>Email:</strong> {order.email}</p>
                                <p><strong>Phone:</strong> {order.phone}</p>
                                <p><strong>Size:</strong> {order.size}</p>
                                <p><strong>Color:</strong> {order.selectedColor || 'N/A'}</p>
                            </InquiryDetail>

                            <CustomOrderDetails>
                                <h4>Customization Info</h4>
                                <p><strong>Fabric:</strong> {order.fabricType || 'Any'}</p>
                                <p><strong>Notes:</strong> {order.customNotes || 'No notes'}</p>
                                
                                {order.referenceImageURL && (
                                    <ReferenceImageContainer>
                                        <h5>Reference Image:</h5>
                                        <img 
                                            src={order.referenceImageURL} 
                                            alt="Reference Design"
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                        />
                                        <a 
                                            href="#" 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if (order.referenceImageURL.startsWith('data:')) {
                                                    const newWindow = window.open();
                                                    newWindow.document.write(`<img src="${order.referenceImageURL}" style="max-width: 100%; height: auto;" />`);
                                                } else {
                                                    window.open(order.referenceImageURL, '_blank');
                                                }
                                            }}
                                        >
                                            Open in New Tab
                                        </a>
                                    </ReferenceImageContainer>
                                )}
                                <div style={{ marginTop: '0.5rem' }}>
                                    <strong>Measurements:</strong>
                                    <div style={{ paddingLeft: '0.5rem', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                        <span>C: {order.measurements.chest || '-'}</span>
                                        <span>W: {order.measurements.waist || '-'}</span>
                                        <span>H: {order.measurements.hip || '-'}</span>
                                        <span>L: {order.measurements.length || '-'}</span>
                                    </div>
                                </div>
                            </CustomOrderDetails>

                            <div style={{ marginTop: '1rem' }}>
                                <strong>Admin Response:</strong>
                                <AdminNoteArea
                                    placeholder="Add a note or feedback for the customer..."
                                    defaultValue={order.adminResponse}
                                    onBlur={(e) => updateCustomOrderStatus(order._id, null, e.target.value)}
                                />
                            </div>

                            <ButtonGroup>
                                <Button success onClick={() => updateCustomOrderStatus(order._id, 'Approved')}>Approve</Button>
                                <Button danger onClick={() => updateCustomOrderStatus(order._id, 'Rejected')}>Reject</Button>
                                <Button style={{ background: '#666' }} onClick={() => deleteCustomOrder(order._id)}>Delete</Button>
                            </ButtonGroup>
                        </Card>
                    ))}
                </Grid>
            </>
        );
    };

    return (
        <ThemeProvider theme={dark}>
            <GlobalStyles />
            <Container>
                <Title>Admin Panel</Title>

                <TabContainer>
                    <Tab active={activeTab === 'about'} onClick={() => setActiveTab('about')}>About</Tab>
                    <Tab active={activeTab === 'shop'} onClick={() => setActiveTab('shop')}>New Collection</Tab>
                    <Tab active={activeTab === 'new-arrival'} onClick={() => setActiveTab('new-arrival')}>New Arrival</Tab>
                    <Tab active={activeTab === 'inquiries'} onClick={() => setActiveTab('inquiries')}>Inquiries</Tab>
                    <Tab active={activeTab === 'custom-orders'} onClick={() => setActiveTab('custom-orders')}>Custom Orders</Tab>
                    <Tab active={activeTab === 'gallery'} onClick={() => setActiveTab('gallery')}>Design Gallery</Tab>
                </TabContainer>

                {loading ? <p>Loading...</p> : (
                    activeTab === 'inquiries' ? renderInquiries() :
                        (activeTab === 'custom-orders' ? renderCustomOrders() :
                            (activeTab === 'gallery' ? <AdminGalleryUpload /> : renderAssets()))
                )}
            </Container>
        </ThemeProvider>
    );
};

export default AdminPanel;
