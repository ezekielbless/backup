import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { galleryAPI } from '../services/api';

/* ─── Design tokens (light theme) ────────────────────────────────── */
const C = {
  bg:       '#f5f6f8',        /* page background */
  white:    '#ffffff',
  panel:    '#ffffff',
  border:   '#e4e7ed',
  borderHi: '#D4AF37',
  input:    '#f8f9fb',
  gold:     '#D4AF37',
  goldDk:   '#B8860B',
  goldLt:   '#F5D769',
  text:     '#1a1d23',
  sub:      '#64748b',
  muted:    '#94a3b8',
  success:  '#059669',
  successBg:'#ecfdf5',
  danger:   '#dc2626',
  dangerBg: '#fef2f2',
  shadow:   'rgba(0,0,0,0.06)',
  shadowMd: 'rgba(0,0,0,0.1)',
};

/* ─── Animations ──────────────────────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const goldPulse = keyframes`
  0%,100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.4); }
  50%      { box-shadow: 0 0 0 6px rgba(212,175,55,0); }
`;
const spin = keyframes`to { transform: rotate(360deg); }`;

/* ─── Page wrapper — transparent, fills container ────────────────── */
const Wrapper = styled.div`
  font-family: 'DM Sans', sans-serif;
  background: ${C.bg};
  color: ${C.text};
  width: 100%;
  min-height: 100%;
  padding: 1.75rem;
  box-sizing: border-box;

  @media (max-width: 768px) { padding: 1.1rem; }
`;

/* ─── Two-column grid ─────────────────────────────────────────────── */
const PageGrid = styled.div`
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 1.1rem;
  align-items: start;
  width: 100%;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

/* ─── Card panel ──────────────────────────────────────────────────── */
const Panel = styled.div`
  background: ${C.white};
  border: 1px solid ${C.border};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 4px ${C.shadow};
  animation: ${fadeUp} 0.3s ease both;
  animation-delay: ${p => p.$delay || '0s'};
`;

const PanelHead = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 1.15rem;
  border-bottom: 1px solid ${C.border};
  background: linear-gradient(to right, rgba(212,175,55,0.05), transparent);
`;

const PanelIcon = styled.span`
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, ${C.gold}, ${C.goldDk});
  border-radius: 7px;
  font-size: 0.85rem;
`;

const PanelTitle = styled.h3`
  font-family: 'Syne', sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  color: ${C.text};
  margin: 0;
  letter-spacing: 0.6px;
  text-transform: uppercase;
`;

const PanelBody = styled.div`
  padding: 1.2rem 1.15rem;

  @media (max-width: 768px) { padding: 1rem; }
`;

/* ─── Form layout ─────────────────────────────────────────────────── */
const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const Row2 = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;

  @media (max-width: 400px) { grid-template-columns: 1fr; }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const Lbl = styled.label`
  font-size: 0.72rem;
  font-weight: 600;
  color: ${C.sub};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const inputBase = css`
  width: 100%;
  height: 36px;
  padding: 0 0.7rem;
  background: ${C.input};
  border: 1.5px solid ${C.border};
  border-radius: 7px;
  color: ${C.text};
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${C.gold};
    background: ${C.white};
    box-shadow: 0 0 0 3px rgba(212,175,55,0.12);
  }
  &::placeholder { color: ${C.muted}; }
`;

const Inp = styled.input`${inputBase}`;
const Sel = styled.select`
  ${inputBase}
  cursor: pointer;
  option { background: ${C.white}; color: ${C.text}; }
`;
const Tex = styled.textarea`
  ${inputBase}
  height: auto;
  min-height: 64px;
  padding: 0.5rem 0.7rem;
  resize: vertical;
`;

/* ─── Method toggle pill ──────────────────────────────────────────── */
const MethodToggle = styled.div`
  display: flex;
  background: ${C.input};
  border: 1.5px solid ${C.border};
  border-radius: 7px;
  overflow: hidden;
  height: 36px;
`;

const MethodBtn = styled.button`
  flex: 1;
  border: none;
  background: ${p => p.$active ? `linear-gradient(135deg,${C.gold},${C.goldDk})` : 'transparent'};
  color: ${p => p.$active ? '#000' : C.sub};
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  transition: background 0.2s, color 0.2s;

  &:hover { color: ${p => p.$active ? '#000' : C.text}; }
`;

/* ─── File input ──────────────────────────────────────────────────── */
const FileHidden  = styled.input`display: none;`;
const ChooseLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  height: 36px;
  padding: 0 0.7rem;
  background: ${C.input};
  border: 1.5px dashed ${C.border};
  border-radius: 7px;
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 500;
  color: ${C.sub};
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.15s, color 0.15s, background 0.15s;

  &:hover { border-color: ${C.gold}; color: ${C.goldDk}; background: rgba(212,175,55,0.04); }
`;

const FileName = styled.p`
  margin: 0.2rem 0 0;
  font-size: 0.76rem;
  color: ${C.success};
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/* ─── Preview ─────────────────────────────────────────────────────── */
const PreviewRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.6rem 0.8rem;
  background: ${C.input};
  border: 1.5px solid ${C.border};
  border-radius: 8px;
`;

const Thumb = styled.div`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: 7px;
  overflow: hidden;
  border: 1.5px solid ${C.border};
  background: ${C.bg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${C.muted};
  font-size: 0.65rem;

  img { width: 100%; height: 100%; object-fit: cover; }
`;

const PreviewMeta = styled.div`
  font-size: 0.7rem;
  color: ${C.sub};
  line-height: 1.5;
`;

/* ─── Divider ─────────────────────────────────────────────────────── */
const Sep = styled.div`
  height: 1px;
  background: ${C.border};
  margin: 0.2rem 0;
`;

/* ─── Submit button ───────────────────────────────────────────────── */
const UploadBtn = styled.button`
  width: 100%;
  height: 40px;
  background: linear-gradient(135deg, ${C.gold} 0%, ${C.goldLt} 50%, ${C.goldDk} 100%);
  background-size: 200% auto;
  color: #000;
  border: none;
  border-radius: 8px;
  font-family: 'Syne', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  cursor: pointer;
  transition: background-position 0.4s, transform 0.2s, box-shadow 0.2s;
  animation: ${p => !p.disabled ? css`${goldPulse} 2.5s infinite` : 'none'};

  &:hover:not(:disabled) {
    background-position: right center;
    transform: translateY(-1px);
    box-shadow: 0 5px 18px rgba(212,175,55,0.35);
    animation: none;
  }
  &:active:not(:disabled) { transform: translateY(0); }
  &:disabled { opacity: 0.55; cursor: not-allowed; animation: none; }
`;

/* ─── Inline feedback ─────────────────────────────────────────────── */
const Msg = styled.p`
  margin: 0;
  padding: 0.45rem 0.65rem;
  border-radius: 7px;
  font-size: 0.75rem;
  font-weight: 500;
  background: ${p => p.$err ? C.dangerBg : C.successBg};
  color:      ${p => p.$err ? C.danger   : C.success};
  border: 1px solid ${p => p.$err ? 'rgba(220,38,38,0.2)' : 'rgba(5,150,105,0.2)'};
  animation: ${fadeUp} 0.2s ease both;
`;

/* ─── Right panel ─────────────────────────────────────────────────── */
const TabBar = styled.div`
  display: flex;
  padding: 0 1rem;
  border-bottom: 1px solid ${C.border};
  background: ${C.white};
`;

const Tab = styled.button`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid ${p => p.$active ? C.gold : 'transparent'};
  margin-bottom: -1px;
  color: ${p => p.$active ? C.goldDk : C.sub};
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;
  white-space: nowrap;

  &:hover { color: ${p => p.$active ? C.goldDk : C.text}; }
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 10px;
  font-size: 0.68rem;
  font-weight: 700;
  background: ${p => p.$active ? `linear-gradient(135deg,${C.gold},${C.goldDk})` : C.bg};
  color: ${p => p.$active ? '#000' : C.muted};
  border: 1px solid ${p => p.$active ? 'transparent' : C.border};
  transition: all 0.15s;
`;

/* ─── Gallery grid ────────────────────────────────────────────────── */
const GalleryBody = styled.div`
  padding: 1rem 1.1rem 1.1rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 0.9rem;

  @media (max-width: 600px) { grid-template-columns: repeat(auto-fill, minmax(155px,1fr)); gap: 0.7rem; }
`;

const Card = styled.div`
  background: ${C.white};
  border: 1.5px solid ${C.border};
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px ${C.shadow};
  transition: border-color 0.2s, transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s;
  animation: ${fadeUp} 0.28s ease both;
  animation-delay: ${p => Math.min(p.$i * 0.03, 0.25)}s;

  &:hover {
    border-color: ${C.gold};
    transform: translateY(-3px);
    box-shadow: 0 8px 22px rgba(212,175,55,0.18);
  }
`;

const CardImg = styled.img`
  width: 100%;
  height: 155px;
  object-fit: contain;
  background: ${C.bg};
  padding: 8px;
  box-sizing: border-box;

  @media (max-width: 600px) { height: 130px; }
`;

const CardInfo = styled.div`
  padding: 0.6rem 0.75rem 0.45rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const CardName = styled.p`
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: ${C.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const CardDesc = styled.p`
  margin: 0;
  font-size: 0.75rem;
  color: ${C.muted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.55rem;
  border-radius: 99px;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  width: fit-content;
  background: ${p => p.$active ? 'rgba(5,150,105,0.1)'  : 'rgba(148,163,184,0.15)'};
  color:      ${p => p.$active ? C.success               : C.muted};
  border: 1px solid ${p => p.$active ? 'rgba(5,150,105,0.25)' : 'rgba(148,163,184,0.25)'};

  &::before {
    content: '';
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
  }
`;

/* ─── Card action buttons ─────────────────────────────────────────── */
const CardFooter = styled.div`
  padding: 0.55rem 0.7rem;
  border-top: 1px solid ${C.border};
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
  background: ${C.bg};
`;

const Btn = styled.button`
  width: 100%;
  height: 31px;
  border-radius: 6px;
  border: 1.5px solid transparent;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.35px;
  transition: transform 0.18s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.18s, filter 0.15s;

  /* Activate */
  ${p => p.$activate && css`
    background: linear-gradient(135deg, ${C.gold}, ${C.goldDk});
    color: #000;
    border-color: transparent;
    &:hover { box-shadow: 0 4px 12px rgba(212,175,55,0.35); filter: brightness(1.06); transform: translateY(-1px); }
  `}

  /* Deactivate */
  ${p => p.$deactivate && css`
    background: ${C.white};
    color: ${C.sub};
    border-color: ${C.border};
    &:hover { border-color: ${C.muted}; color: ${C.text}; transform: translateY(-1px); box-shadow: 0 3px 8px ${C.shadow}; }
  `}

  /* Delete */
  ${p => p.$delete && css`
    background: ${C.dangerBg};
    color: ${C.danger};
    border-color: rgba(220,38,38,0.2);
    &:hover { background: ${C.danger}; color: #fff; border-color: ${C.danger}; box-shadow: 0 4px 12px rgba(220,38,38,0.28); transform: translateY(-1px); }
  `}

  &:active { transform: translateY(0) scale(0.98); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

/* ─── Empty / Loading ─────────────────────────────────────────────── */
const Empty = styled.div`
  text-align: center;
  padding: 2.5rem 1rem;
  color: ${C.muted};
  font-size: 0.8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;

  span { font-size: 2.2rem; opacity: 0.3; }
`;

const Spinner = styled.div`
  width: 18px;
  height: 18px;
  border: 2px solid ${C.border};
  border-top-color: ${C.gold};
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  margin: 0 auto;
`;

/* ══════════════════════════════════════════════════════════════════ */
const AdminGalleryUpload = () => {
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'Men',
    imageUrl: '', altText: '', displayOrder: 0,
  });
  const [fileName, setFileName]           = useState('');
  const [imagePreview, setImagePreview]   = useState('');
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading]             = useState(false);
  const [fetchLoading, setFetchLoading]   = useState(false);
  const [message, setMessage]             = useState('');
  const [isError, setIsError]             = useState(false);
  const [uploadMethod, setUploadMethod]   = useState('url');
  const [activeTab, setActiveTab]         = useState('Men');

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchGalleryImages = async () => {
      setFetchLoading(true);
      try {
        const res = await galleryAPI.getAdminAll({ signal: controller.signal });
        if (isMounted && res.success) {
          setGalleryImages(res.data);
        }
      } catch (err) {
        if (isMounted && err.name !== 'AbortError') {
          console.error(err);
        }
      }
      if (isMounted) setFetchLoading(false);
    };

    fetchGalleryImages();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const fetchGalleryImages = async () => {
    setFetchLoading(true);
    try {
      const res = await galleryAPI.getAdminAll();
      setGalleryImages(res.success ? res.data : []);
    } catch (err) {
      console.error('Error fetching gallery:', err);
    } finally {
      setFetchLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'displayOrder' ? (value === '' ? 0 : parseInt(value) || 0) : value,
    }));
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (max 2MB for base64 conversion)
    const maxSizeMB = 2;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    
    if (file.size > maxSizeBytes) {
      setIsError(true);
      setMessage(`File size must be less than ${maxSizeMB}MB. Your file is ${(file.size / 1024 / 1024).toFixed(2)}MB`);
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setFormData(prev => ({ ...prev, imageUrl: reader.result, altText: prev.altText || file.name }));
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({ ...prev, imageUrl: url }));
    setImagePreview(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.imageUrl || !formData.category) {
      setIsError(true);
      setMessage('Title, image, and category are required.');
      return;
    }
    setLoading(true); setMessage(''); setIsError(false);
    try {
      const res = await galleryAPI.create({ ...formData });
      if (res.success) {
        setMessage('Image uploaded successfully!');
        setFormData({ title:'', description:'', category:'Men', imageUrl:'', altText:'', displayOrder:0 });
        setFileName(''); setImagePreview('');
        fetchGalleryImages();
      } else {
        setIsError(true); setMessage(res.message || 'Upload failed.');
      }
    } catch (err) {
      setIsError(true); setMessage('Error: ' + err.message);
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image?')) return;
    try {
      const res = await galleryAPI.delete(id);
      if (res.success) {
        setMessage('Image deleted.'); setIsError(false);
        fetchGalleryImages();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) { setIsError(true); setMessage('Delete error: ' + err.message); }
  };

  const handleToggleActive = async (id) => {
    try {
      const res = await galleryAPI.toggleActive(id);
      if (res.success) fetchGalleryImages();
    } catch (err) { console.error(err); }
  };

  const TABS = ['Men', 'Women', 'Children'];
  const grouped = {
    Men:      galleryImages.filter(i => i.category === 'Men'),
    Women:    galleryImages.filter(i => i.category === 'Women'),
    Children: galleryImages.filter(i => i.category === 'Children'),
  };

  return (
    <>
      <Wrapper>
        <PageGrid>

          {/* ── LEFT: Upload form ────────────────────────────────── */}
          <Panel $delay="0s">
            <PanelHead>
              <PanelIcon>⬆</PanelIcon>
              <PanelTitle>Upload Image</PanelTitle>
            </PanelHead>

            <PanelBody>
              <form onSubmit={handleSubmit}>
                <Stack>

                  {/* Source toggle */}
                  <Field>
                    <Lbl>Source</Lbl>
                    <MethodToggle>
                      <MethodBtn type="button" $active={uploadMethod === 'url'}
                        onClick={() => setUploadMethod('url')}>URL</MethodBtn>
                      <MethodBtn type="button" $active={uploadMethod === 'file'}
                        onClick={() => setUploadMethod('file')}>File</MethodBtn>
                    </MethodToggle>
                  </Field>

                  {/* Image input */}
                  <Field>
                    <Lbl>Image *</Lbl>
                    {uploadMethod === 'url' ? (
                      <Inp type="url" placeholder="https://example.com/image.jpg"
                        value={formData.imageUrl} onChange={handleUrlChange} required />
                    ) : (
                      <>
                        <FileHidden type="file" id="imgFile" accept="image/*" onChange={handleFileSelect} />
                        <ChooseLabel htmlFor="imgFile">📂 Choose image file…</ChooseLabel>
                        {fileName && <FileName>✓ {fileName}</FileName>}
                      </>
                    )}
                  </Field>

                  {/* Preview */}
                  {imagePreview && (
                    <PreviewRow>
                      <Thumb><img src={imagePreview} alt="preview" /></Thumb>
                      <PreviewMeta>
                        Preview<br />
                        <span style={{ color: C.success, fontSize: '0.65rem', fontWeight: 600 }}>✓ Ready to upload</span>
                      </PreviewMeta>
                    </PreviewRow>
                  )}

                  <Sep />

                  {/* Title + Category */}
                  <Row2>
                    <Field>
                      <Lbl>Title *</Lbl>
                      <Inp type="text" name="title" placeholder="e.g. Blue Shirt"
                        value={formData.title} onChange={handleInputChange} required />
                    </Field>
                    <Field>
                      <Lbl>Category *</Lbl>
                      <Sel name="category" value={formData.category} onChange={handleInputChange} required>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Children">Children</option>
                      </Sel>
                    </Field>
                  </Row2>

                  {/* Description */}
                  <Field>
                    <Lbl>Description</Lbl>
                    <Tex name="description" placeholder="Brief description of the design…"
                      value={formData.description} onChange={handleInputChange} />
                  </Field>

                  {/* Alt + Order */}
                  <Row2>
                    <Field>
                      <Lbl>Alt Text</Lbl>
                      <Inp type="text" name="altText" placeholder="For screen readers"
                        value={formData.altText} onChange={handleInputChange} />
                    </Field>
                    <Field>
                      <Lbl>Display Order</Lbl>
                      <Inp type="number" name="displayOrder" placeholder="0" min="0"
                        value={formData.displayOrder} onChange={handleInputChange} />
                    </Field>
                  </Row2>

                  <Sep />

                  <UploadBtn type="submit" disabled={loading}>
                    {loading ? <Spinner /> : '⬆ Upload to Gallery'}
                  </UploadBtn>

                  {message && <Msg $err={isError}>{message}</Msg>}

                </Stack>
              </form>
            </PanelBody>
          </Panel>

          {/* ── RIGHT: Manage Gallery ─────────────────────────────── */}
          <Panel $delay="0.07s">
            <PanelHead>
              <PanelIcon>🖼</PanelIcon>
              <PanelTitle>Manage Gallery</PanelTitle>
            </PanelHead>

            {/* Category tabs */}
            <TabBar>
              {TABS.map(tab => (
                <Tab key={tab} $active={activeTab === tab} onClick={() => setActiveTab(tab)}>
                  {tab}
                  <Chip $active={activeTab === tab}>{grouped[tab].length}</Chip>
                </Tab>
              ))}
            </TabBar>

            <GalleryBody>
              {fetchLoading ? (
                <Empty><Spinner /><span style={{ fontSize:'0.8rem', opacity:1, color: C.muted }}>Loading images…</span></Empty>
              ) : grouped[activeTab].length === 0 ? (
                <Empty>
                  <span>🖼</span>
                  No images in <strong>{activeTab}</strong> yet
                </Empty>
              ) : (
                <Grid>
                  {grouped[activeTab].map((img, i) => (
                    <Card key={img._id} $i={i}>
                      <CardImg
                        src={img.imageUrl}
                        alt={img.altText || img.title}
                        onError={e => { e.target.src = 'https://via.placeholder.com/200x130?text=Error'; }}
                      />
                      <CardInfo>
                        <CardName title={img.title}>{img.title}</CardName>
                        {img.description && <CardDesc title={img.description}>{img.description}</CardDesc>}
                        <StatusBadge $active={img.isActive}>
                          {img.isActive ? 'Active' : 'Inactive'}
                        </StatusBadge>
                      </CardInfo>

                      <CardFooter>
                        {img.isActive ? (
                          <Btn $deactivate onClick={() => handleToggleActive(img._id)}>
                            ◌ Deactivate
                          </Btn>
                        ) : (
                          <Btn $activate onClick={() => handleToggleActive(img._id)}>
                            ◉ Activate
                          </Btn>
                        )}
                        <Btn $delete onClick={() => handleDelete(img._id)}>
                          🗑 Delete
                        </Btn>
                      </CardFooter>
                    </Card>
                  ))}
                </Grid>
              )}
            </GalleryBody>
          </Panel>

        </PageGrid>
      </Wrapper>
    </>
  );
};

export default AdminGalleryUpload;