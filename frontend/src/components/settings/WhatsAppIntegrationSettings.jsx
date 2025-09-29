import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Card, 
  CardHeader, 
  CardBody, 
  CardFooter,
  Button, 
  Form, 
  FormGroup, 
  Label, 
  Input, 
  Alert,
  Row,
  Col,
  Spinner,
  Badge
} from 'reactstrap';
import QRCodeModal from './QRCodeModal';

const WhatsAppIntegrationSettings = () => {
  const [integration, setIntegration] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('disconnected');

  // Load existing integration configuration
  useEffect(() => {
    loadIntegration();
  }, []);

  const loadIntegration = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/whatsapp-integration');
      
      if (response.data.data) {
        setIntegration(response.data.data);
        setPhoneNumber(response.data.data.phoneNumber);
        
        // Load connection status
        loadConnectionStatus();
      }
    } catch (error) {
      console.error('Error loading integration:', error);
      showMessage('Gagal memuat konfigurasi', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const loadConnectionStatus = async () => {
    try {
      const response = await axios.get('/api/whatsapp-connection/connection-status');
      
      if (response.data.data) {
        const data = response.data.data;
        setConnectionStatus(data.status);
        
        // Jika ada QR code di response, set QR code
        if (data.qrCode) {
          setQrCode(data.qrCode);
        } else if (data.status === 'connected') {
          setQrCode(''); // Clear QR code jika terhubung
        }
      }
    } catch (error) {
      console.error('Error loading connection status:', error);
    }
  };

  const saveConfiguration = async (e) => {
    e.preventDefault();
    
    if (!phoneNumber) {
      showMessage('Nomor telepon diperlukan', 'danger');
      return;
    }

    try {
      setSaving(true);
      const response = await axios.post('/api/whatsapp-integration', {
        phoneNumber: phoneNumber
      });
      
      setIntegration(response.data.data);
      showMessage(response.data.message, 'success');
      
      // Reload connection status
      loadConnectionStatus();
    } catch (error) {
      showMessage(error.response?.data?.message || 'Gagal menyimpan konfigurasi', 'danger');
    } finally {
      setSaving(false);
    }
  };

  const connectWhatsApp = async () => {
    try {
      setConnecting(true);
      setQrCode(''); // Clear QR code sebelumnya
      showMessage('Menghubungkan ke WhatsApp...', 'info');
      
      const response = await axios.post('/api/whatsapp-connection/connect');
      
      showMessage(response.data.message, 'info');
      
      // Mulai polling untuk QR code
      startQRCodePolling();
    } catch (error) {
      console.error('Error connecting WhatsApp:', error);
      showMessage(error.response?.data?.message || 'Gagal menghubungkan ke WhatsApp', 'danger');
    } finally {
      setConnecting(false);
    }
  };

  const startQRCodePolling = () => {
    let attempts = 0;
    const maxAttempts = 60; // 2 menit dengan interval 2 detik
    
    const interval = setInterval(async () => {
      try {
        attempts++;
        console.log('Polling QR Code attempt:', attempts);
        
        const response = await axios.get('/api/whatsapp-integration/qr-code');
        console.log('QR Code response:', response.data);
        
        if (response.data.success && response.data.data && response.data.data.qrCode) {
          const qrCodeData = response.data.data.qrCode;
          console.log('QR Code found:', qrCodeData);
          setQrCode(qrCodeData);
          clearInterval(interval);
          showMessage('QR Code tersedia! Silakan scan menggunakan WhatsApp Anda.', 'success');
          return;
        } else {
          console.log('QR Code not available yet');
        }
        
        if (attempts >= maxAttempts) {
          console.log('Max polling attempts reached');
          clearInterval(interval);
          showMessage('Gagal mendapatkan QR Code. Silakan coba lagi.', 'danger');
        }
      } catch (error) {
        console.error('Error polling QR Code:', error);
        // Continue polling
      }
    }, 2000);
  };

  const disconnectWhatsApp = async () => {
    try {
      const response = await axios.post('/api/whatsapp-connection/disconnect');
      
      showMessage(response.data.message, 'success');
      setQrCode('');
      setConnectionStatus('disconnected');
      
      // Reload connection status
      loadConnectionStatus();
    } catch (error) {
      showMessage(error.response?.data?.message || 'Gagal memutuskan koneksi', 'danger');
    }
  };

  const sendTestMessage = async () => {
    const testNumber = prompt('Masukkan nomor telepon untuk pesan test (format: 081234567890):');
    const testMessage = 'Test pesan dari Asisten Keuangan';
    
    if (!testNumber) return;
    
    try {
      const response = await axios.post('/api/whatsapp-connection/send-test-message', {
        phoneNumber: testNumber,
        message: testMessage
      });
      
      showMessage(response.data.message, 'success');
    } catch (error) {
      showMessage(error.response?.data?.message || 'Gagal mengirim pesan test', 'danger');
    }
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 5000);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <Spinner color="primary" />
        <span className="ml-2">Memuat konfigurasi...</span>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <h5 className="mb-0">
          <i className="fab fa-whatsapp text-success mr-2"></i>
          Integrasi WhatsApp
        </h5>
      </CardHeader>
      
      <CardBody>
        {message && (
          <Alert color={messageType}>
            {message}
          </Alert>
        )}
        
        {!integration ? (
          <Alert color="info">
            <i className="fas fa-info-circle mr-2"></i>
            Anda belum mengonfigurasi integrasi WhatsApp. Silakan masukkan nomor telepon Anda untuk memulai.
          </Alert>
        ) : (
          <div className="mb-4">
            <Row>
              <Col md="6">
                <div className="mb-3">
                  <Label>Nomor Telepon Terdaftar</Label>
                  <p className="font-weight-bold">{integration.phoneNumber}</p>
                </div>
              </Col>
              <Col md="6">
                <div className="mb-3">
                  <Label>Status Koneksi</Label>
                  <p>
                    {connectionStatus === 'connected' && <Badge color="success">Terhubung</Badge>}
                    {connectionStatus === 'connecting' && <Badge color="warning">Menghubungkan</Badge>}
                    {connectionStatus === 'disconnected' && <Badge color="secondary">Terputus</Badge>}
                    {connectionStatus === 'error' && <Badge color="danger">Error</Badge>}
                    {connectionStatus === 'not_configured' && <Badge color="light">Tidak Diketahui</Badge>}
                  </p>
                </div>
              </Col>
            </Row>
            
            {integration.lastConnected && (
              <div className="mb-3">
                <Label>Terakhir Terhubung</Label>
                <p>{new Date(integration.lastConnected).toLocaleString('id-ID')}</p>
              </div>
            )}
          </div>
        )}
        
        <Form onSubmit={saveConfiguration}>
          <FormGroup>
            <Label htmlFor="phoneNumber">Nomor Telepon WhatsApp</Label>
            <Input
              type="text"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Masukkan nomor telepon WhatsApp (contoh: 081234567890)"
              disabled={saving || connecting}
            />
            <small className="form-text text-muted">
              Masukkan nomor telepon yang terdaftar di WhatsApp. Pastikan nomor ini aktif dan dapat menerima pesan.
            </small>
          </FormGroup>
          
          <Button 
            type="submit" 
            color="primary" 
            disabled={saving || connecting}
          >
            {saving ? (
              <>
                <Spinner size="sm" className="mr-2" />
                Menyimpan...
              </>
            ) : (
              <>
                <i className="fas fa-save mr-2"></i>
                {integration ? 'Perbarui Konfigurasi' : 'Simpan Konfigurasi'}
              </>
            )}
          </Button>
        </Form>
        
        {integration && (
          <div className="mt-4">
            <hr />
            
            {/* Status connection message */}
            {connectionStatus === 'connected' ? (
              <Alert color="success">
                <i className="fas fa-check-circle mr-2"></i>
                WhatsApp sudah terhubung! Anda dapat menerima dan mengirim pesan.
              </Alert>
            ) : connectionStatus === 'connecting' ? (
              <Alert color="info">
                <i className="fas fa-sync-alt fa-spin mr-2"></i>
                Menghubungkan ke WhatsApp... Mohon tunggu QR Code muncul.
              </Alert>
            ) : (
              <Alert color="warning">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                WhatsApp belum terhubung. Klik tombol "Hubungkan ke WhatsApp" untuk memulai proses koneksi.
              </Alert>
            )}
            
            {/* Connection buttons */}
            <div className="d-flex flex-wrap gap-2 mb-3">
              <Button 
                color={connectionStatus === 'connected' ? 'secondary' : 'success'} 
                onClick={connectWhatsApp}
                disabled={connecting || connectionStatus === 'connected' || connectionStatus === 'connecting'}
              >
                {connecting ? (
                  <>
                    <Spinner size="sm" className="mr-2" />
                    Menghubungkan...
                  </>
                ) : (
                  <>
                    <i className="fab fa-whatsapp mr-2"></i>
                    {connectionStatus === 'connected' ? 'Terhubung' : 'Hubungkan ke WhatsApp'}
                  </>
                )}
              </Button>
              
              {connectionStatus === 'connected' && (
                <Button 
                  color="danger" 
                  onClick={disconnectWhatsApp}
                >
                  <i className="fas fa-plug mr-2"></i>
                  Putuskan Koneksi
                </Button>
              )}
              
              <Button 
                color="info" 
                onClick={sendTestMessage}
                disabled={connectionStatus !== 'connected'}
              >
                <i className="fas fa-paper-plane mr-2"></i>
                Kirim Pesan Test
              </Button>
            </div>
            
            {/* Show QR Code if available */}
            {qrCode && (
              <div className="mt-3 text-center">
                <h6>Scan QR Code dengan WhatsApp</h6>
                <img 
                  src={qrCode} 
                  alt="WhatsApp QR Code" 
                  className="img-fluid border p-3 rounded"
                  style={{ maxWidth: '250px' }}
                />
                <p className="mt-2 text-muted">
                  Scan QR code di atas menggunakan aplikasi WhatsApp Anda untuk menghubungkan akun.
                </p>
                <Button 
                  color="primary" 
                  size="sm"
                  onClick={() => setShowQRModal(true)}
                >
                  <i className="fas fa-expand mr-2"></i>
                  Lihat di Modal
                </Button>
              </div>
            )}
          </div>
        )}
        
        <QRCodeModal 
          isOpen={showQRModal}
          toggle={() => setShowQRModal(!showQRModal)}
          qrCode={qrCode}
          onScanSuccess={() => {
            setShowQRModal(false);
            // Reload connection status after successful scan
            setTimeout(() => {
              loadConnectionStatus();
            }, 2000);
          }}
        />
      </CardBody>
      
      <CardFooter>
        <small className="text-muted">
          <i className="fas fa-info-circle mr-2"></i>
          Integrasi WhatsApp memungkinkan Anda untuk menerima dan mengirim pesan langsung dari aplikasi ini melalui WhatsApp.
        </small>
      </CardFooter>
    </Card>
  );
};

export default WhatsAppIntegrationSettings;