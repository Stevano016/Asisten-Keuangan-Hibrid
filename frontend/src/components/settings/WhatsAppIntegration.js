import React, { useState } from 'react';

const WhatsAppIntegration = () => {
  const [integrationStatus, setIntegrationStatus] = useState(false); // true if connected
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [errors, setErrors] = useState({});

  // Function to validate phone number
  const validatePhone = (phone) => {
    if (!phone.trim()) {
      setErrors({ phone: 'Nomor WhatsApp wajib diisi' });
      return false;
    }

    // Basic validation for Indonesian phone numbers
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,9}$/;
    if (!phoneRegex.test(phone)) {
      setErrors({ phone: 'Format nomor WhatsApp tidak valid' });
      return false;
    }

    setErrors({});
    return true;
  };

  // Function to start integration
  const handleConnect = () => {
    if (!validatePhone(phoneNumber)) return;

    // In a real app, this would trigger the actual integration process
    // For now, we'll simulate showing the QR code
    setShowQR(true);
    setIntegrationStatus(false);
  };

  // Function to disconnect
  const handleDisconnect = () => {
    if (window.confirm('Apakah Anda yakin ingin memutuskan koneksi WhatsApp?')) {
      setIntegrationStatus(false);
      setPhoneNumber('');
      setShowQR(false);
    }
  };

  // Function to simulate scanning QR
  const handleScanComplete = () => {
    setShowQR(false);
    setIntegrationStatus(true);
  };

  // Function to cancel QR process
  const handleCancelQR = () => {
    setShowQR(false);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Integrasi WhatsApp</h2>

      <div className="bg-gray-50 p-6 rounded-lg dark:bg-gray-700">
        {integrationStatus ? (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4 dark:bg-green-900/30">
              <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2 dark:text-gray-200">WhatsApp Terhubung!</h3>
            <p className="text-gray-600 mb-4 dark:text-gray-400">Akun WhatsApp Anda telah berhasil terhubung ke Asisten Keuangan.</p>
            <button
              onClick={handleDisconnect}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 dark:hover:bg-red-700"
            >
              Putuskan Koneksi
            </button>
          </div>
        ) : showQR ? (
          <div className="text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-4 dark:text-gray-200">Scan QR Code</h3>
            <p className="text-gray-600 mb-6 dark:text-gray-400">Buka aplikasi WhatsApp di ponsel Anda, ketuk menu {'>'} Perangkat Tertaut {'>'} Tautkan perangkat, lalu scan QR code di bawah ini.</p>
            
            {/* QR Code Placeholder */}
            <div className="flex justify-center mb-6">
              <div className="bg-white p-4 border-2 border-gray-300 rounded-lg inline-block dark:bg-gray-600 dark:border-gray-500">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-64 h-64 flex items-center justify-center dark:bg-gray-700 dark:border-gray-600">
                  <span className="text-gray-500 dark:text-gray-400">QR Code</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-3">
              <button
                onClick={handleScanComplete}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 dark:hover:bg-green-700"
              >
                Saya Sudah Scan
              </button>
              <button
                onClick={handleCancelQR}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 dark:hover:bg-gray-600"
              >
                Batal
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-300">
                Nomor WhatsApp
              </label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Contoh: 081234567890"
                className={`w-full p-2 border rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white ${errors.phone ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-500'}`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1 dark:text-red-400">{errors.phone}</p>}
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p className="mb-2">Cara menghubungkan:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Masukkan nomor WhatsApp Anda</li>
                <li>Klik "Hubungkan ke WhatsApp"</li>
                <li>Scan QR Code yang muncul menggunakan aplikasi WhatsApp di ponsel Anda</li>
              </ol>
            </div>
            
            <button
              onClick={handleConnect}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 dark:hover:bg-green-700"
            >
              Hubungkan ke WhatsApp
            </button>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 dark:bg-blue-900/20 dark:border-blue-800">
        <h3 className="font-medium text-blue-800 mb-2 dark:text-blue-300">Bagaimana Integrasi WhatsApp Bekerja?</h3>
        <ul className="text-blue-700 text-sm space-y-1 dark:text-blue-400">
          <li>• Kirimkan pesan ke nomor WhatsApp terdaftar untuk mencatat transaksi cepat</li>
          <li>• Dapatkan notifikasi pengingat anggaran melalui WhatsApp</li>
          <li>• Akses ringkasan keuangan harian melalui chat WhatsApp</li>
          <li>• Semua data tetap aman dan terenkripsi</li>
        </ul>
      </div>
    </div>
  );
};

export default WhatsAppIntegration;