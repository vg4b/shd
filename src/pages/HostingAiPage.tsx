import React from 'react';
import VoucherPage from './VoucherPage';

// Also rendered on the legacy routes (webhosting-nolimit, webhosting-lowcost,
// wordpress-hosting, website); the canonical URL points to /hosting-ai/.
const HostingAiPage: React.FC = () => {
  return <VoucherPage category="hostingAi" />;
};

export default HostingAiPage;
