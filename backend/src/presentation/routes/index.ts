import express, { Router } from 'express';
import dotenv from 'dotenv';
import { ProductController } from '../controllers/ProductController.js';
import { RecommendationController } from '../controllers/RecommendationController.js';
import { InteractionController } from '../controllers/InteractionController.js';

dotenv.config();

const router: Router = express.Router();

const databaseId = process.env.RECOMBEE_DATABASE_ID || '';
const secretToken = process.env.RECOMBEE_SECRET_TOKEN || '';

const productController = new ProductController();
const recommendationController = new RecommendationController(databaseId, secretToken);
const interactionController = new InteractionController(databaseId, secretToken);

// Product routes
router.get('/products', (req, res) => productController.getAllProducts(req, res));
router.get('/products/:id', (req, res) => productController.getProductById(req, res));

// Recommendation routes
router.get('/recommendations/user/:userId', (req, res) => 
  recommendationController.getRecommendationsForUser(req, res));
router.get('/recommendations/similar/:itemId', (req, res) => 
  recommendationController.getSimilarProducts(req, res));

// Interaction routes
router.post('/interactions', (req, res) => 
  interactionController.registerInteraction(req, res));

export default router;

