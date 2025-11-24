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
import { recommendationService, Product, Recommendation } from '../services/api';

interface RecommendationsProps {
  userId?: string;
  onProductSelect?: (product: Product) => void;
}

export default function Recommendations({ userId, onProductSelect }: RecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string>(userId || 'user-001');
  const [count, setCount] = useState<number>(6);
  const [scenario, setScenario] = useState<string>('default');

  // Carrega recomendações apenas quando o userId inicial mudar (vindo de props)
  useEffect(() => {
    if (userId && userId !== currentUserId) {
      setCurrentUserId(userId);
    }
  }, [userId]);

  const loadRecommendations = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await recommendationService.getForUser(currentUserId, count, scenario);
      setRecommendations(response.data.recommendations || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      const axiosError = err as { response?: { data?: { error?: string } } };
      setError('Erro ao carregar recomendações: ' + (axiosError.response?.data?.error || errorMessage));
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
        Recomendações Personalizadas
      </Typography>
      <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
        <TextField
          label="ID do Usuário"
          value={currentUserId}
          onChange={(e) => setCurrentUserId(e.target.value)}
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
          placeholder="default"
          helperText="ID do scenario criado no Recombee"
        />
        <Button variant="contained" onClick={loadRecommendations}>
          Atualizar
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {recommendations.length === 0 && !loading && (
        <Alert severity="info">
          Nenhuma recomendação disponível. Tente registrar algumas interações primeiro.
        </Alert>
      )}

      <Grid container spacing={3}>
        {recommendations.map((rec, index) => {
          const product = rec.product;
          if (!product) return null;

          return (
            <Grid item xs={12} sm={6} md={4} key={rec.itemId || index}>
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
                  {rec.score && (
                    <Typography variant="caption" color="text.secondary">
                      Score: {rec.score.toFixed(2)}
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

