import axios from 'axios';
import { PicsumImage } from '../types';
import { API_BASE } from '../utils/constants';

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

export const fetchImages = async (
  page: number,
  limit: number,
): Promise<PicsumImage[]> => {
  const response = await apiClient.get<PicsumImage[]>('', {
    params: { page, limit },
  });
  return response.data;
};
