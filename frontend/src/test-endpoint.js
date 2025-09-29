// File untuk menguji endpoint dashboard secara langsung
import { dashboardAPI } from './api';

const testEndpoint = async () => {
  try {
    console.log('Testing dashboard endpoint...');
    const response = await dashboardAPI.getDashboardSummary();
    console.log('Success:', response.data);
  } catch (error) {
    console.error('Error details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      config: error.config
    });
  }
};

// Jalankan test
testEndpoint();