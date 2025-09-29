const axios = require('axios');
const { setupServer } = require('../server'); // atau file server yang digunakan untuk testing

describe('Dashboard API Integration Tests', () => {
  let server;
  const baseURL = 'http://localhost:5000/api'; // Port default atau gunakan variabel lingkungan
  let token; // Token untuk otentikasi

  beforeAll(async () => {
    // Mulai server sebelum test
    server = await setupServer();
    
    // Dapatkan token login untuk testing
    // Di sini kita perlu login untuk mendapatkan token
    try {
      const response = await axios.post(`${baseURL}/users/login`, {
        email: 'test@example.com', // Ganti dengan email test
        password: 'password123'     // Ganti dengan password test
      });
      token = response.data.data.token;
    } catch (error) {
      console.error('Login failed:', error.message);
      // Bisa membuat user test jika belum ada
    }
  });

  afterAll(async () => {
    // Hentikan server setelah test
    if (server) {
      server.close();
    }
  });

  describe('Rekap Harian API', () => {
    test('should return daily summary', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/daily-summary`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('totalIncome');
      expect(response.data.data).toHaveProperty('totalExpenses');
      expect(response.data.data).toHaveProperty('date');
    });
  });

  describe('Rekap Mingguan API', () => {
    test('should return weekly summary', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/weekly-summary`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('totalIncome');
      expect(response.data.data).toHaveProperty('totalExpenses');
      expect(response.data.data).toHaveProperty('period');
    });
  });

  describe('Rekap Bulanan API', () => {
    test('should return monthly summary', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/monthly-summary`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('totalIncome');
      expect(response.data.data).toHaveProperty('totalExpenses');
      expect(response.data.data).toHaveProperty('period');
    });
  });

  describe('Rekap Tahunan API', () => {
    test('should return yearly summary', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/yearly-summary`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('totalIncome');
      expect(response.data.data).toHaveProperty('totalExpenses');
      expect(response.data.data).toHaveProperty('period');
    });
  });

  describe('Quick Check API', () => {
    test('should return current balance', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/balance`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('totalBalance');
    });

    test('should return today\'s expenses', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/today-expenses`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('totalExpenses');
      expect(response.data.data).toHaveProperty('categoryExpenses');
    });

    test('should return remaining budget', async () => {
      if (!token) {
        console.log('Skipping test - no auth token');
        return;
      }
      
      const response = await axios.get(`${baseURL}/dashboard/remaining-budget?category=Makanan`, {
        headers: {
          'x-auth-token': token
        }
      });
      
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('success', true);
      expect(response.data.data).toHaveProperty('category');
      expect(response.data.data).toHaveProperty('total');
      expect(response.data.data).toHaveProperty('used');
      expect(response.data.data).toHaveProperty('remaining');
    });
  });
});