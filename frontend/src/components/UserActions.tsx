import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Paper,
  Grid,
  SelectChangeEvent,
} from '@mui/material';
import { interactionService, InteractionType } from '../services/api';

interface UserActionsProps {
  userId?: string;
  onInteractionRegistered?: () => void;
}

export default function UserActions({ userId: initialUserId, onInteractionRegistered }: UserActionsProps) {
  const [userId, setUserId] = useState<string>(initialUserId || 'user-001');
  const [itemId, setItemId] = useState<string>('');
  const [interactionType, setInteractionType] = useState<InteractionType>('view');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialUserId) {
      setUserId(initialUserId);
    }
  }, [initialUserId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!userId || !itemId) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setMessage(null);
      
      await interactionService.register(userId, itemId, interactionType);
      
      setMessage(`Interação "${interactionType}" registrada com sucesso!`);
      setItemId('');
      
      if (onInteractionRegistered) {
        onInteractionRegistered();
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      const axiosError = err as { response?: { data?: { error?: string } } };
      setError('Erro ao registrar interação: ' + (axiosError.response?.data?.error || errorMessage));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Typography variant="h5" gutterBottom>
        Simular Interação do Usuário
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Registre interações (visualização, compra, adicionar ao carrinho) para melhorar as recomendações
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="ID do Usuário"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
              placeholder="user-001"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="ID do Produto"
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              required
              placeholder="tenis-001"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Tipo de Interação</InputLabel>
              <Select
                value={interactionType}
                label="Tipo de Interação"
                onChange={(e: SelectChangeEvent<InteractionType>) => setInteractionType(e.target.value as InteractionType)}
              >
                <MenuItem value="view">Visualizar</MenuItem>
                <MenuItem value="cart">Adicionar ao Carrinho</MenuItem>
                <MenuItem value="purchase">Comprar</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Box sx={{ mt: 2 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{ mr: 2 }}
          >
            {loading ? 'Registrando...' : 'Registrar Interação'}
          </Button>
        </Box>
      </form>

      {message && (
        <Alert severity="success" sx={{ mt: 2 }} onClose={() => setMessage(null)}>
          {message}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
    </Paper>
  );
}

