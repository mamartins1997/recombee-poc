import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Tabs, Tab, Typography } from '@mui/material';
import theme from './theme';
import Layout from './components/Layout';
import ProductList from './components/ProductList';
import Recommendations from './components/Recommendations';
import UserActions from './components/UserActions';
import SimilarProducts from './components/SimilarProducts';
import { interactionService, Product } from './services/api';

interface TabPanelProps {
  children?: React.ReactNode;
  value: number;
  index: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string>('user-001');

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number): void => {
    setTabValue(newValue);
  };

  const handleProductSelect = async (product: Product): Promise<void> => {
    setSelectedProduct(product);
    // Auto-register view interaction
    try {
      await interactionService.register(currentUserId, product.id, 'view');
    } catch (error) {
      console.error('Failed to register view:', error);
    }
  };

  const handleInteractionRegistered = (): void => {
    // Refresh recommendations if on that tab
    if (tabValue === 1) {
      // Force re-render by updating a state
      setTabValue(1);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Catálogo" />
            <Tab label="Recomendações" />
            <Tab label="Produtos Similares" />
            <Tab label="Interações" />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <ProductList onProductSelect={handleProductSelect} />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <UserActions
            userId={currentUserId}
            onInteractionRegistered={handleInteractionRegistered}
          />
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Usuário atual: <strong>{currentUserId}</strong>
            </Typography>
          </Box>
          <Recommendations
            userId={currentUserId}
            onProductSelect={handleProductSelect}
          />
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <SimilarProducts
            itemId={selectedProduct?.id || 'tenis-001'}
            onProductSelect={handleProductSelect}
          />
        </TabPanel>

        <TabPanel value={tabValue} index={3}>
          <UserActions onInteractionRegistered={handleInteractionRegistered} />
          <Box sx={{ mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              Use este formulário para simular interações do usuário. 
              As interações ajudam o sistema de recomendação a aprender sobre as preferências dos usuários.
            </Typography>
          </Box>
        </TabPanel>
      </Layout>
    </ThemeProvider>
  );
}

export default App;

