export interface Risk {
  id: string;
  title: string;
  category: 'Performance' | 'Scalability' | 'Security' | 'Accessibility';
  severity: 'High' | 'Medium' | 'Low';
  description: string;
  affectedFeatures: string[];
  blackBoxMitigations: string[];
}

export const risks: Risk[] = [
  // Performance Risks
  {
    id: 'RISK-PERF-001',
    title: 'VR Rendering Performance Degradation',
    category: 'Performance',
    severity: 'High',
    description: 'Complex VR environments with multiple avatars and 3D assets may cause frame rate drops below acceptable thresholds (90 FPS), leading to motion sickness and poor user experience.',
    affectedFeatures: ['VR/AR Authentication', 'Avatar Customization', 'Meeting Integration'],
    blackBoxMitigations: [
      'Load test VR environments with increasing avatar counts (10, 20, 50, 100)',
      'Monitor frame rate using VR headset performance overlay',
      'Test with various 3D model complexities and polygon counts',
      'Validate level-of-detail (LOD) system by observing visual quality at different distances',
      'Measure time-to-first-render for VR scenes',
      'Test on minimum spec hardware to ensure baseline performance'
    ]
  },
  {
    id: 'RISK-PERF-002',
    title: 'Real-time Chat Message Latency',
    category: 'Performance',
    severity: 'Medium',
    description: 'High message volume or network congestion may cause delays in message delivery, disrupting real-time communication.',
    affectedFeatures: ['Real-time Chat', 'Meeting Integration'],
    blackBoxMitigations: [
      'Send timestamped messages and measure end-to-end latency',
      'Test under various network conditions (3G, 4G, WiFi, throttled)',
      'Simulate high message volume (100+ messages/second)',
      'Verify message ordering is preserved',
      'Test WebSocket reconnection behavior',
      'Monitor message delivery indicators and read receipts'
    ]
  },
  {
    id: 'RISK-PERF-003',
    title: 'File Upload/Download Bottlenecks',
    category: 'Performance',
    severity: 'Medium',
    description: 'Large file transfers may timeout or fail, especially on mobile networks or when multiple users upload simultaneously.',
    affectedFeatures: ['File Sharing', 'Avatar Customization'],
    blackBoxMitigations: [
      'Test file uploads of varying sizes (1MB to 100MB)',
      'Measure upload/download throughput and compare to baseline',
      'Test concurrent uploads from multiple users',
      'Verify resume capability for interrupted transfers',
      'Test on different network speeds (broadband, mobile, throttled)',
      'Validate progress indicators update accurately'
    ]
  },
  {
    id: 'RISK-PERF-004',
    title: 'Cross-Device Synchronization Delays',
    category: 'Performance',
    severity: 'Medium',
    description: 'State changes on one device may not sync quickly to other devices, causing inconsistent user experience.',
    affectedFeatures: ['Cross-Device', 'Avatar Customization', 'Real-time Chat'],
    blackBoxMitigations: [
      'Make changes on one device and measure time until visible on another',
      'Test with multiple simultaneous sessions per user',
      'Verify conflict resolution when same data is modified on multiple devices',
      'Test sync behavior when device comes back online after being offline',
      'Monitor sync indicators and status messages'
    ]
  },

  // Scalability Risks
  {
    id: 'RISK-SCAL-001',
    title: 'Concurrent User Capacity Limits',
    category: 'Scalability',
    severity: 'High',
    description: 'System may become unstable or unresponsive when concurrent user count exceeds design capacity, leading to service degradation or outages.',
    affectedFeatures: ['VR/AR Authentication', 'Meeting Integration', 'Real-time Chat'],
    blackBoxMitigations: [
      'Execute load tests with increasing user counts (100, 500, 1K, 5K, 10K)',
      'Monitor response times and error rates at each load level',
      'Identify breaking point where system becomes unstable',
      'Test auto-scaling behavior by observing response time recovery',
      'Verify graceful degradation (e.g., queue system, waiting rooms)',
      'Test load balancing by connecting from different geographic regions'
    ]
  },
  {
    id: 'RISK-SCAL-002',
    title: 'Meeting Room Capacity Exceeded',
    category: 'Scalability',
    severity: 'High',
    description: 'Large meetings may exceed participant limits, causing audio/video quality degradation or preventing users from joining.',
    affectedFeatures: ['Meeting Integration', 'Real-time Chat'],
    blackBoxMitigations: [
      'Create meetings with increasing participant counts',
      'Monitor audio/video quality metrics at each level',
      'Test behavior when capacity is reached (error messages, waiting room)',
      'Verify that users beyond capacity receive clear messaging',
      'Test different meeting modes (audio-only, video, screen share)',
      'Measure bandwidth consumption per participant'
    ]
  },
  {
    id: 'RISK-SCAL-003',
    title: 'File Storage Exhaustion',
    category: 'Scalability',
    severity: 'Medium',
    description: 'Users may reach storage quotas, preventing further uploads and disrupting workflows.',
    affectedFeatures: ['File Sharing', 'Avatar Customization'],
    blackBoxMitigations: [
      'Upload files until quota is reached',
      'Verify warning messages appear at 80%, 90%, 100% capacity',
      'Test that uploads are blocked when quota is exceeded',
      'Verify quota information is displayed accurately',
      'Test file deletion and quota reclamation',
      'Test admin quota increase workflow'
    ]
  },
  {
    id: 'RISK-SCAL-004',
    title: 'Database Query Performance at Scale',
    category: 'Scalability',
    severity: 'Medium',
    description: 'As data volume grows, queries may slow down, affecting features like chat history, file search, and user lookup.',
    affectedFeatures: ['Real-time Chat', 'File Sharing', 'VR/AR Authentication'],
    blackBoxMitigations: [
      'Test search and filter operations with large datasets',
      'Measure query response times with 1K, 10K, 100K records',
      'Test pagination performance',
      'Verify that older data loads slower but doesn\'t block new data',
      'Test concurrent queries from multiple users',
      'Monitor API response times under load'
    ]
  },

  // Security Risks
  {
    id: 'RISK-SEC-001',
    title: 'Authentication Bypass Vulnerabilities',
    category: 'Security',
    severity: 'High',
    description: 'Weak authentication mechanisms may allow unauthorized access through credential stuffing, brute force, or session hijacking.',
    affectedFeatures: ['VR/AR Authentication'],
    blackBoxMitigations: [
      'Attempt brute force attacks and verify account lockout after N attempts',
      'Test session token security (expiration, rotation, secure flags)',
      'Attempt to reuse old session tokens after logout',
      'Test MFA bypass attempts',
      'Verify password reset flow cannot be exploited',
      'Test for timing attacks on login endpoint',
      'Attempt credential stuffing with known breached credentials'
    ]
  },
  {
    id: 'RISK-SEC-002',
    title: 'Malicious File Upload',
    category: 'Security',
    severity: 'High',
    description: 'Users may attempt to upload malicious files (executables, scripts) that could compromise system or other users.',
    affectedFeatures: ['File Sharing', 'Avatar Customization'],
    blackBoxMitigations: [
      'Attempt to upload executable files (.exe, .sh, .bat)',
      'Attempt to upload files with double extensions (file.pdf.exe)',
      'Upload files with malicious content (scripts, macros)',
      'Test file size limit enforcement',
      'Verify file type validation (MIME type, magic bytes)',
      'Test that uploaded files are served with correct Content-Type headers',
      'Attempt path traversal in file names (../../etc/passwd)'
    ]
  },
  {
    id: 'RISK-SEC-003',
    title: 'Unauthorized Data Access',
    category: 'Security',
    severity: 'High',
    description: 'Users may attempt to access other users\' data through API manipulation or privilege escalation.',
    affectedFeatures: ['Real-time Chat', 'File Sharing', 'Avatar Customization', 'Meeting Integration'],
    blackBoxMitigations: [
      'Attempt to access other users\' profiles by manipulating user IDs',
      'Test horizontal privilege escalation (user A accessing user B\'s data)',
      'Test vertical privilege escalation (user accessing admin functions)',
      'Verify that private chats are not accessible to non-participants',
      'Test that shared files respect permission settings',
      'Attempt to join meetings without invitation',
      'Test API endpoints with missing or invalid authentication tokens'
    ]
  },
  {
    id: 'RISK-SEC-004',
    title: 'Data Transmission Security',
    category: 'Security',
    severity: 'High',
    description: 'Sensitive data transmitted over insecure channels may be intercepted or tampered with.',
    affectedFeatures: ['VR/AR Authentication', 'Real-time Chat', 'File Sharing', 'Meeting Integration'],
    blackBoxMitigations: [
      'Monitor network traffic and verify all connections use HTTPS/WSS',
      'Verify TLS version is 1.2 or higher',
      'Check SSL certificate validity and chain',
      'Test that HTTP requests are redirected to HTTPS',
      'Verify sensitive data is not logged in browser console or network logs',
      'Test that credentials are not sent in URL parameters',
      'Verify WebSocket connections are encrypted'
    ]
  },
  {
    id: 'RISK-SEC-005',
    title: 'Privacy and Data Leakage',
    category: 'Security',
    severity: 'Medium',
    description: 'User data may be exposed through error messages, logs, or insufficient access controls.',
    affectedFeatures: ['VR/AR Authentication', 'Avatar Customization', 'Real-time Chat', 'File Sharing'],
    blackBoxMitigations: [
      'Verify error messages don\'t reveal sensitive information',
      'Test that user data is not exposed in API responses to unauthorized users',
      'Verify that deleted data is actually removed',
      'Test data export functionality for completeness',
      'Test data deletion (right to be forgotten)',
      'Verify that user activity is not visible to others without permission',
      'Test that avatar customizations are private until published'
    ]
  },

  // Accessibility Risks
  {
    id: 'RISK-ACC-001',
    title: 'Keyboard Navigation Barriers',
    category: 'Accessibility',
    severity: 'High',
    description: 'Users who cannot use a mouse may be unable to access critical features if keyboard navigation is incomplete.',
    affectedFeatures: ['VR/AR Authentication', 'Real-time Chat', 'File Sharing', 'Meeting Integration'],
    blackBoxMitigations: [
      'Navigate entire application using only keyboard (Tab, Enter, Esc, Arrow keys)',
      'Verify all interactive elements are reachable',
      'Test that focus order is logical',
      'Verify focus indicators are visible',
      'Test that keyboard traps don\'t exist',
      'Verify keyboard shortcuts are documented and work',
      'Test that modal dialogs can be closed with Esc key'
    ]
  },
  {
    id: 'RISK-ACC-002',
    title: 'Screen Reader Incompatibility',
    category: 'Accessibility',
    severity: 'High',
    description: 'Blind or visually impaired users may be unable to use the platform if screen reader support is inadequate.',
    affectedFeatures: ['VR/AR Authentication', 'Avatar Customization', 'Real-time Chat', 'File Sharing', 'Meeting Integration'],
    blackBoxMitigations: [
      'Test with NVDA, JAWS, and VoiceOver screen readers',
      'Verify all content is announced correctly',
      'Test that form labels are associated with inputs',
      'Verify error messages are announced',
      'Test that dynamic content updates are announced',
      'Verify ARIA labels and roles are present and correct',
      'Test that images have appropriate alt text'
    ]
  },
  {
    id: 'RISK-ACC-003',
    title: 'Insufficient Color Contrast',
    category: 'Accessibility',
    severity: 'Medium',
    description: 'Users with visual impairments may struggle to read text or distinguish UI elements if color contrast is insufficient.',
    affectedFeatures: ['VR/AR Authentication', 'Avatar Customization', 'Real-time Chat', 'File Sharing', 'Meeting Integration'],
    blackBoxMitigations: [
      'Use automated tools (axe, WAVE) to check contrast ratios',
      'Verify text contrast ratio is at least 4.5:1 (WCAG AA)',
      'Verify large text contrast ratio is at least 3:1',
      'Test with color blindness simulators',
      'Verify that color is not the only means of conveying information',
      'Test in high contrast mode',
      'Verify UI is usable in bright sunlight (mobile)'
    ]
  },
  {
    id: 'RISK-ACC-004',
    title: 'VR/AR Motion Sickness',
    category: 'Accessibility',
    severity: 'Medium',
    description: 'Users may experience motion sickness or discomfort in VR/AR environments, limiting platform usability.',
    affectedFeatures: ['VR/AR Authentication', 'Avatar Customization', 'Meeting Integration'],
    blackBoxMitigations: [
      'Test comfort settings (teleport vs smooth locomotion)',
      'Verify comfort mode reduces motion effects',
      'Test that frame rate remains stable (no drops below 90 FPS)',
      'Verify that camera movements are smooth',
      'Test that users can adjust field of view',
      'Verify that vignette effects are available during movement',
      'Test that users can take breaks (pause functionality)'
    ]
  },
  {
    id: 'RISK-ACC-005',
    title: 'Mobile Touch Target Size',
    category: 'Accessibility',
    severity: 'Medium',
    description: 'Small touch targets on mobile devices may be difficult to tap accurately, especially for users with motor impairments.',
    affectedFeatures: ['VR/AR Authentication', 'Real-time Chat', 'File Sharing', 'Meeting Integration'],
    blackBoxMitigations: [
      'Measure touch target sizes (should be at least 44x44 pixels)',
      'Test tapping accuracy on small screens',
      'Verify adequate spacing between interactive elements',
      'Test with accessibility features enabled (larger text, zoom)',
      'Verify that gestures have alternatives (e.g., buttons for swipe actions)',
      'Test on various screen sizes (phone, tablet)',
      'Test with one-handed use'
    ]
  }
];
