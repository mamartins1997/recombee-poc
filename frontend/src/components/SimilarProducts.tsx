import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Alert,
  TextField,
  Button,
} from '@mui/material';
import { recommendationService, Product, SimilarProduct } from '../services/api';

interface SimilarProductsProps {
  itemId?: string;
  onProductSelect?: (product: Product) => void;
}

export default function SimilarProducts({ itemId, onProductSelect }: SimilarProductsProps) {
  const [similarProducts, setSimilarProducts] = useState<SimilarProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentItemId, setCurrentItemId] = useState<string>(itemId || 'tenis-001');
  const [count, setCount] = useState<number>(6);
  const [scenario, setScenario] = useState<string>('ItemToItem');

  // Atualiza currentItemId quando a prop itemId mudar
  useEffect(() => {
    if (itemId && itemId !== currentItemId) {
      setCurrentItemId(itemId);
    }
  }, [itemId]);

  const loadSimilarProducts = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await recommendationService.getSimilar(currentItemId, count, scenario);
      setSimilarProducts(response.data.similarProducts || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      const axiosError = err as { response?: { data?: { error?: string } } };
      setError('Erro ao carregar produtos similares: ' + (axiosError.response?.data?.error || errorMessage));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        Produtos Similares
      </Typography>
      <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
        <TextField
          label="ID do Produto"
          value={currentItemId}
          onChange={(e) => setCurrentItemId(e.target.value)}
          size="small"
        />
        <TextField
          label="Quantidade"
          type="number"
          value={count}
          onChange={(e) => setCount(parseInt(e.target.value) || 6)}
          size="small"
          sx={{ width: 100 }}
        />
        <TextField
          label="Scenario (ID)"
          value={scenario}
          onChange={(e) => setScenario(e.target.value)}
          size="small"
          placeholder="ItemToItem"
          helperText="ID do scenario criado no Recombee"
        />
        <Button variant="contained" onClick={loadSimilarProducts}>
          Buscar
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {similarProducts.length === 0 && !loading && (
        <Alert severity="info">
          Nenhum produto similar encontrado.
        </Alert>
      )}

      <Grid container spacing={3}>
        {similarProducts.map((sim, index) => {
          const product = sim.product;
          if (!product) return null;

          return (
            <Grid item xs={12} sm={6} md={4} key={sim.itemId || index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  '&:hover': {
                    boxShadow: 6,
                  },
                }}
                onClick={() => onProductSelect && onProductSelect(product)}
              >
                <CardMedia
                  component="div"
                  sx={{
                    height: 200,
                    backgroundColor: 'grey.200',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="h6" color="text.secondary">
                    {product.name}
                  </Typography>
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="h2">
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {product.brand} - {product.category}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    {product.tags?.map((tag, idx) => (
                      <Chip
                        key={idx}
                        label={tag}
                        size="small"
                        sx={{ mr: 0.5, mb: 0.5 }}
                      />
                    ))}
                  </Box>
                  <Typography variant="h6" color="primary">
                    R$ {product.price?.toFixed(2)}
                  </Typography>
                  {sim.score && (
                    <Typography variant="caption" color="text.secondary">
                      Score: {sim.score.toFixed(2)}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}

