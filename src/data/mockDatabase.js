const mockDatabase = {
  users: [
    { userId: 'JD001', name: 'jaiideep', aadhaarNumber: '123456789012', role: 'user' },
    { userId: 'JD002', name: 'ramakrishna', aadhaarNumber: '234567890123', role: 'user' },
    { userId: 'JD003', name: 'shanmkuh', aadhaarNumber: '345678901234', role: 'user' },
    { userId: 'JD004', name: 'hussian vali', aadhaarNumber: '456789012345', role: 'user' },
    { userId: 'JD005', name: 'tarun', aadhaarNumber: '567890123456', role: 'user' },
  ],
  developer: {
    role: 'creator',
    accessKey: 'JAIIDEEP_DEV_2026',
    reservedIdentifier: 'jaiideep_creator',
  },
};

module.exports = { mockDatabase };
