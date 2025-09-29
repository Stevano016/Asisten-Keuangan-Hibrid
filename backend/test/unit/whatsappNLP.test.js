const { identifyQuickCheckRequest } = require('../utils/whatsappNLP');

describe('IdentifyQuickCheckRequest', () => {
  test('should identify balance check request', () => {
    const result = identifyQuickCheckRequest('Saldo sekarang berapa?');
    expect(result).not.toBeNull();
    expect(result.type).toBe('balance_check');
  });

  test('should identify daily expense check request', () => {
    const result = identifyQuickCheckRequest('Pengeluaran hari ini');
    expect(result).not.toBeNull();
    expect(result.type).toBe('daily_expense_check');
  });

  test('should identify remaining budget check request', () => {
    const result = identifyQuickCheckRequest('Sisa budget makan');
    expect(result).not.toBeNull();
    expect(result.type).toBe('remaining_budget_check');
  });

  test('should identify daily summary check request', () => {
    const result = identifyQuickCheckRequest('Rekap harian');
    expect(result).not.toBeNull();
    expect(result.type).toBe('daily_summary_check');
  });

  test('should identify weekly summary check request', () => {
    const result = identifyQuickCheckRequest('Rekap minggu ini');
    expect(result).not.toBeNull();
    expect(result.type).toBe('weekly_summary_check');
  });

  test('should identify monthly summary check request', () => {
    const result = identifyQuickCheckRequest('Rekap bulan ini');
    expect(result).not.toBeNull();
    expect(result.type).toBe('monthly_summary_check');
  });

  test('should identify yearly summary check request', () => {
    const result = identifyQuickCheckRequest('Rekap tahunan');
    expect(result).not.toBeNull();
    expect(result.type).toBe('yearly_summary_check');
  });

  test('should identify PDF export request', () => {
    const result = identifyQuickCheckRequest('File PDF laporan');
    expect(result).not.toBeNull();
    expect(result.type).toBe('pdf_export_request');
  });

  test('should identify Excel export request', () => {
    const result = identifyQuickCheckRequest('Export Excel');
    expect(result).not.toBeNull();
    expect(result.type).toBe('excel_export_request');
  });

  test('should return null for unrecognized requests', () => {
    const result = identifyQuickCheckRequest('Pesan tidak dikenal');
    expect(result).toBeNull();
  });
});