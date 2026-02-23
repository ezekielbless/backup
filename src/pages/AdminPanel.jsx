import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { inquiryAPI, customOrderAPI } from '../services/api';

const Container = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: ${props => props.theme.body};
  color: ${props => props.theme.text};
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h1`
  font-family: 'Kaushan Script';
  font-size: ${props => props.theme.fontxxl};
  margin-bottom: 2rem;
`;

const TabContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const Tab = styled.button`
  padding: 0.5rem 1.5rem;
  background-color: ${props => props.active ? props.theme.text : 'transparent'};
  color: ${props => props.active ? props.theme.body : props.theme.text};
  border: 1px solid ${props => props.theme.text};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.text};
    color: ${props => props.theme.body};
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
  border: 1px solid ${props => props.theme.text};
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: ${props => props.$unread ? `rgba(${props.theme.textRgba}, 0.1)` : 'transparent'};
`;

const ImagePreview = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const Input = styled.input`
  padding: 0.5rem;
  background: transparent;
  border: 1px solid ${props => props.theme.text};
  color: ${props => props.theme.text};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const Button = styled.button`
  padding: 0.5rem;
  flex: 1;
  background-color: ${props => {
        if (props.danger) return '#ff4d4d';
        if (props.success) return '#4BB543';
        if (props.warning) return '#ffcc00';
        return props.theme.text;
    }};
  color: ${props => props.warning ? '#000' : props.theme.body};
  border: none;
  cursor: pointer;
`;

const InquiryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid ${props => `rgba(${props.theme.textRgba}, 0.2)`};
  padding-bottom: 0.5rem;
`;

const Badge = styled.span`
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  background-color: ${props => {
        switch (props.status) {
            case 'Unread':
            case 'Pending': return '#ffcc00';
            case 'Read': return '#3498db';
            case 'Replied':
            case 'Approved': return '#4BB543';
            case 'Rejected': return '#ff4d4d';
            default: return props.theme.text;
        }
    }};
  color: ${props => (props.status === 'Unread' || props.status === 'Pending') ? '#000' : '#fff'};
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
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  font-size: 0.9rem;
  line-height: 1.4;
  white-space: pre-wrap;
`;

const CustomOrderDetails = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  font-size: 0.85rem;

  h4 {
    margin-bottom: 0.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 0.2rem;
  }

  p {
    margin: 0.2rem 0;
  }
`;

const AdminNoteArea = styled.textarea`
  width: 100%;
  padding: 0.5rem;
  margin-top: 0.5rem;
  background: transparent;
  border: 1px solid ${props => props.theme.text};
  color: ${props => props.theme.text};
  font-family: inherit;
  min-height: 60px;
`;

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('about');
    const [assets, setAssets] = useState([]);
    const [inquiries, setInquiries] = useState([]);
    const [customOrders, setCustomOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState('All');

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
        const newAsset = {
            section: activeTab,
            imageUrl: formData.get('imageUrl'),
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
                fetchAssets();
            }
        } catch (error) {
            console.error('Error adding asset:', error);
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
            <form onSubmit={handleAdd} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Input name="imageUrl" placeholder="Image URL" required style={{ flex: 1, minWidth: '200px' }} />
                {(activeTab === 'shop' || activeTab === 'new-arrival') && (
                    <Input name="name" placeholder="Image Name" style={{ flex: 1, minWidth: '200px' }} />
                )}
                <Button type="submit">Add Image</Button>
            </form>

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
                                    <p><strong>Ref:</strong> <a href={order.referenceImageURL} target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>View Reference</a></p>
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
        <Container>
            <Title>Admin Panel</Title>

            <TabContainer>
                <Tab active={activeTab === 'about'} onClick={() => setActiveTab('about')}>About</Tab>
                <Tab active={activeTab === 'shop'} onClick={() => setActiveTab('shop')}>New Collection</Tab>
                <Tab active={activeTab === 'new-arrival'} onClick={() => setActiveTab('new-arrival')}>New Arrival</Tab>
                <Tab active={activeTab === 'inquiries'} onClick={() => setActiveTab('inquiries')}>Inquiries</Tab>
                <Tab active={activeTab === 'custom-orders'} onClick={() => setActiveTab('custom-orders')}>Custom Orders</Tab>
            </TabContainer>

            {loading ? <p>Loading...</p> : (
                activeTab === 'inquiries' ? renderInquiries() :
                    (activeTab === 'custom-orders' ? renderCustomOrders() : renderAssets())
            )}
        </Container>
    );
};

export default AdminPanel;
