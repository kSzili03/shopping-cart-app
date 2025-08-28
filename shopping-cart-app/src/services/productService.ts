import axios from 'axios';  // HTTP client for making API requests
import type { Product } from '../types/Product/Product';  // Product type to ensure correct typing of API response

// Base URL of the product API endpoint
const API_URL = 'https://fakestoreapi.com/products';

/**
 * Function: fetchProducts
 *
 * Asynchronously fetches a list of products from the API.
 *
 * Returns:
 * - Promise<Product[]>: Resolves with an array of Product objects retrieved from the API.
 *
 * Throws:
 * - Any error encountered during the API request is logged and re-thrown.
 */
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    // Perform a GET request to the API endpoint
    const response = await axios.get(API_URL);
    
    // Return the array of products from the response data
    return response.data as Product[];
  } catch (error) {
    // Log the error and propagate it upwards
    console.error('Failed to fetch products:', error);
    throw error;
  }
};
