import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import { motion } from 'framer-motion';
import { galleryAPI } from '../services/api';
import { dark } from '../styles/Themes';
import GlobalStyles from '../styles/GlobalStyles';

const FontImport = styled.div`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
`;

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

const NavButtons = styled.div`
  display: flex;
  gap: 1rem;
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

const Container = styled.div`
  min-height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, #f8f8f8 0%, #ffffff 100%);
  color: #000000;
  padding: 3rem 2rem;
  font-family: 'Poppins', sans-serif;

  @media (max-width: 48em) {
    padding: 2rem 1rem;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: center;
  color: #000000;
  letter-spacing: -0.5px;

  @media (max-width: 48em) {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
`;

const FilterBtn = styled.button`
  padding: 0.7rem 1.5rem;
  background-color: ${props => props.active ? '#D4AF37' : 'transparent'};
  color: ${props => props.active ? '#000000' : '#000000'};
  border: 2px solid #D4AF37;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: ${props => props.active ? '700' : '600'};
  letter-spacing: 0.3px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 4px;

  &:hover {
    background-color: #D4AF37;
    color: #000000;
    transform: translateY(-2px);
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 64em) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  @media (max-width: 48em) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }
`;

const DesignCard = styled(motion.div)`
  border: 1px solid #e0e0e0;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  &:hover {
    border-color: #D4AF37;
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(212, 175, 55, 0.15);
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 350px;
  overflow: hidden;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.3s ease;

    ${DesignCard}:hover & {
      transform: scale(1.08);
    }
  }
`;

const DesignInfo = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  flex-grow: 1;
`;

const DesignTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
  color: #000000;
  letter-spacing: -0.3px;
`;

const DesignCategory = styled.p`
  font-size: 0.9rem;
  color: #666666;
  margin: 0;
  text-transform: capitalize;
  font-weight: 500;
`;

const DesignPrice = styled.p`
  font-size: 1rem;
  font-weight: 700;
  color: #D4AF37;
  margin: 0.5rem 0 0 0;
`;

const CustomizeBtn = styled.button`
  padding: 0.9rem 1.5rem;
  background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
  color: #000000;
  border: none;
  cursor: pointer;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: auto;
  border-radius: 4px;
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
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  font-size: 1.2rem;
  color: #666666;
  font-weight: 500;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  font-size: 1.1rem;
  color: #999999;
  font-weight: 500;
`;

const CustomizePage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [categories, setCategories] = useState(['All']);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await galleryAPI.getAll();
      if (response.success && response.data) {
        // Extract unique categories from gallery
        const uniqueCategories = ['All', ...new Set(response.data.map(p => p.category).filter(Boolean))];
        setCategories(uniqueCategories);
        setProducts(response.data);
        setFilteredProducts(response.data);
      }
    } catch (error) {
      console.error('Error fetching gallery images:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p => p.category === category);
      setFilteredProducts(filtered);
    }
  };

  const handleCustomizeClick = (design) => {
    const designData = {
      id: design._id,
      title: design.title,
      image: design.imageUrl,
      category: design.category,
      description: design.description,
    };
    navigate('/customize-design', { state: { design: designData } });
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <ThemeProvider theme={dark}>
      <GlobalStyles />
      <Nav>
        <NavButtons>
          <BackBtn onClick={() => navigate('/')}>Back Home</BackBtn>
        </NavButtons>
      </Nav>

      <Container>
        <Title>Fashion Design Gallery</Title>

        {/* Filter Section */}
        <FilterContainer>
          {categories.map((cat) => (
            <FilterBtn
              key={cat}
              active={activeFilter === cat}
              onClick={() => handleFilterChange(cat)}
            >
              {cat}
            </FilterBtn>
          ))}
        </FilterContainer>

        {/* Gallery Section */}
        {loading ? (
          <LoadingContainer>Loading designs...</LoadingContainer>
        ) : filteredProducts.length === 0 ? (
          <EmptyState>No designs found in this category</EmptyState>
        ) : (
          <GalleryGrid>
            {filteredProducts.map((design, index) => (
              <DesignCard
                key={design._id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <ImageWrapper>
                  <img
                    src={design.imageUrl}
                    alt={design.altText || design.title}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=Design+Image';
                    }}
                  />
                </ImageWrapper>
                <DesignInfo>
                  <DesignTitle>{design.title}</DesignTitle>
                  {design.category && <DesignCategory>{design.category}</DesignCategory>}
                  {design.description && <DesignCategory>{design.description}</DesignCategory>}
                  <CustomizeBtn onClick={() => handleCustomizeClick(design)}>
                    Customize Design
                  </CustomizeBtn>
                </DesignInfo>
              </DesignCard>
            ))}
          </GalleryGrid>
        )}
      </Container>
    </ThemeProvider>
  );
};

export default CustomizePage;
