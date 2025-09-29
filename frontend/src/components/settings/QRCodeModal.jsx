import React from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';

const QRCodeModal = ({ isOpen, toggle, qrCode, onScanSuccess }) => {
  return (
    <Modal isOpen={isOpen} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>
        <i className="fab fa-whatsapp text-success mr-2"></i>
        Scan QR Code WhatsApp
      </ModalHeader>
      <ModalBody className="text-center">
        {qrCode ? (
          <div>
            <img 
              src={qrCode} 
              alt="WhatsApp QR Code" 
              className="img-fluid border p-3 rounded"
              style={{ maxWidth: '300px' }}
            />
            <div className="mt-3">
              <p className="lead">
                <i className="fas fa-qrcode text-success mr-2"></i>
                Scan QR Code dengan WhatsApp Anda
              </p>
              <p className="text-muted">
                Buka WhatsApp > Pengaturan > Perangkat Tertaut > Hubungkan Perangkat > Scan QR Code
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="spinner-border text-primary" role="status">
              <span className="sr-only">Memuat...</span>
            </div>
            <p className="mt-2">Memuat QR Code...</p>
          </div>
        )}
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" onClick={toggle}>
          Tutup
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default QRCodeModal;