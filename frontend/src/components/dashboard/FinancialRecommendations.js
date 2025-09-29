import React from 'react';

const FinancialRecommendations = ({ recommendations = [] }) => {
  // Filter hanya rekomendasi yang valid
  const validRecommendations = recommendations.filter(rec => 
    rec && 
    typeof rec.title === 'string' && 
    typeof rec.description === 'string'
  );

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50 dark:bg-red-900/20';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low':
        return 'border-l-green-500 bg-green-50 dark:bg-green-900/20';
      default:
        return 'border-l-gray-500 bg-gray-50 dark:bg-gray-800/20';
    }
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'warning':
        return (
          <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
        );
      case 'info':
        return (
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
    }
  };

  if (validRecommendations.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto bg-gray-100 dark:bg-gray-700 rounded-full p-3 w-16 h-16 flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">Tidak Ada Rekomendasi</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Tidak ditemukan rekomendasi keuangan saat ini. Data Anda terlihat sehat!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {validRecommendations.map((recommendation, index) => (
        <div 
          key={index} 
          className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(recommendation.priority || 'low')}`}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              {getRecommendationIcon(recommendation.type || 'info')}
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-gray-800 dark:text-gray-200">
                {recommendation.title || 'Rekomendasi Tanpa Judul'}
              </h3>
              <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                <p>{recommendation.description || 'Deskripsi rekomendasi tidak tersedia'}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FinancialRecommendations;