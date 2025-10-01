import React, { useState, useMemo } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  CircularProgress,
  IconButton,
  Paper
} from '@mui/material';
import { ShoppingCart, Home, Category } from '@mui/icons-material';
import { products, categories } from '../../data/mockData';
import { AppState } from '../types';

const ProductsScreen: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    selectedCategory: null,
    showCategories: false,
    loading: false
  });

  const filteredProducts = useMemo(() => {
    if (!appState.selectedCategory) {
      return products;
    }
    return products.filter(product => product.category === appState.selectedCategory);
  }, [appState.selectedCategory]);

  const handleGetStarted = () => {
    setAppState(prev => ({
      ...prev,
      showCategories: true,
      selectedCategory: null,
      loading: true
    }));

    setTimeout(() => {
      setAppState(prev => ({
        ...prev,
        loading: false
      }));
    }, 1000);
  };

  const handleCategorySelect = (categoryName: string) => {
    setAppState(prev => ({
      ...prev,
      selectedCategory: categoryName,
      showCategories: false,
      loading: true
    }));

    setTimeout(() => {
      setAppState(prev => ({
        ...prev,
        loading: false
      }));
    }, 800);
  };

  const handleShowAllProducts = () => {
    setAppState(prev => ({
      ...prev,
      selectedCategory: null,
      showCategories: false,
      loading: true
    }));

    setTimeout(() => {
      setAppState(prev => ({
        ...prev,
        loading: false
      }));
    }, 800);
  };

  const handleGoHome = () => {
    setAppState({
      selectedCategory: null,
      showCategories: false,
      loading: false
    });
  };

  const showWelcome = !appState.showCategories && !appState.selectedCategory && !appState.loading;

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar
        position="static"
        sx={{
          backgroundColor: 'white',
          color: 'black',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        <Toolbar>
          <IconButton onClick={handleGoHome} sx={{ mr: 2, color: 'primary.main' }}>
            <Home />
          </IconButton>

          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: 'bold', color: 'black' }}
          >
            ShopNow
          </Typography>

          {appState.selectedCategory && (
            <Button
              variant="outlined"
              onClick={handleShowAllProducts}
              sx={{ mr: 2, color: 'black', borderColor: 'black' }}
            >
              Show All Products
            </Button>
          )}

          <Button
            variant="contained"
            onClick={handleGetStarted}
            startIcon={<Category />}
            sx={{
              backgroundColor: '#1976d2',
              color: 'white',
              '&:hover': { backgroundColor: '#1565c0' }
            }}
          >
            Get Started
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Welcome Screen */}
        {showWelcome && (
          <Paper
            elevation={0}
            sx={{
              textAlign: 'center',
              py: 15,
              px: 3,
              backgroundColor: 'transparent',
              backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: 4
            }}
          >
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4, color: 'white' }}>
              Welcome to <span style={{ color: '#ffd700' }}>ShopNow</span>
            </Typography>
            <Typography
              variant="h5"
              component="p"
              sx={{ mb: 6, maxWidth: '600px', mx: 'auto', opacity: 0.9, color: 'white' }}
            >
              Discover amazing products across various categories. Click "Get Started" to begin your
              shopping journey!
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={handleGetStarted}
              startIcon={<ShoppingCart />}
              sx={{
                backgroundColor: '#ffd700',
                color: '#333',
                fontSize: '1.1rem',
                px: 4,
                py: 1.5,
                fontWeight: 'bold',
                '&:hover': { backgroundColor: '#ffed4a' }
              }}
            >
              Get Started
            </Button>
          </Paper>
        )}

        {/* Loading Spinner */}
        {appState.loading && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '400px'
            }}
          >
            <CircularProgress size={60} sx={{ color: 'primary.main' }} />
          </Box>
        )}

        {/* Categories Flex Layout */}
        {!appState.loading && appState.showCategories && (
          <Box>
            <Typography
              variant="h3"
              align="center"
              gutterBottom
              sx={{ fontWeight: 'bold', mb: 1, color: 'black' }}
            >
              Browse Categories
            </Typography>
            <Typography variant="h6" align="center" sx={{ mb: 6, color: 'black' }}>
              Select a category to explore products
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 3,
                justifyContent: 'center'
              }}
            >
              {categories.map(category => (
                <Card
                  key={category.id}
                  onClick={() => handleCategorySelect(category.name)}
                  sx={{
                    width: 260,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                    },
                    textAlign: 'center'
                  }}
                >
                  <CardMedia
                    component="img"
                    height="140"
                    image={category.image}
                    alt={category.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', color: 'black' }}>
                      {category.name}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, color: 'black' }}>
                      {category.description}
                    </Typography>
                    <Chip label={`${category.productCount} products`} color="primary" size="small" />
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        )}

        {/* Products Flex Layout */}
        {!appState.loading && (appState.selectedCategory || (!appState.showCategories && !showWelcome)) && (
          <Box>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 1, color: 'black' }}>
              {appState.selectedCategory ? `${appState.selectedCategory} Products` : 'All Products'}
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, color: 'black' }}>
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              {appState.selectedCategory && ` in ${appState.selectedCategory}`}
            </Typography>

            {filteredProducts.length === 0 ? (
              <Paper sx={{ textAlign: 'center', py: 8, px: 3 }}>
                <Typography variant="h5" gutterBottom sx={{ color: 'black' }}>
                  No products found
                </Typography>
                <Typography variant="body1" sx={{ color: 'black' }}>
                  Try selecting a different category
                </Typography>
              </Paper>
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 3
                }}
              >
                {filteredProducts.map(product => (
                  <Card
                    key={product.id}
                    sx={{
                      width: 260,
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 6px 20px rgba(0,0,0,0.1)'
                      }
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.image}
                      alt={product.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1, p: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 'bold', flex: 1, mr: 1, color: 'black' }}
                        >
                          {product.name}
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'black' }}>
                          ${product.price}
                        </Typography>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          mb: 2,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          color: 'black'
                        }}
                      >
                        {product.description}
                      </Typography>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Chip 
                          label={product.category} 
                          variant="outlined" 
                          size="small" 
                          sx={{ color: 'black', borderColor: 'black' }}
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ mr: 0.5, color: 'black' }}>
                            ★
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'black' }}>
                            {product.rating}
                          </Typography>
                        </Box>
                      </Box>

                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<ShoppingCart />}
                        sx={{
                          backgroundColor: 'primary.main',
                          color: 'white',
                          '&:hover': { backgroundColor: 'primary.dark' }
                        }}
                      >
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ProductsScreen;