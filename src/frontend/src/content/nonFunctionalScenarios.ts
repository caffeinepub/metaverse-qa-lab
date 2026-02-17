export interface NonFunctionalScenario {
  id: string;
  title: string;
  category: 'Performance' | 'Scalability' | 'Security' | 'Accessibility';
  description: string;
  testApproach: string;
  acceptanceCriteria: string[];
}

export const nonFunctionalScenarios: NonFunctionalScenario[] = [
  // Performance
  {
    id: 'NF-PERF-001',
    title: 'Login Response Time',
    category: 'Performance',
    description: 'Measure the time taken from credential submission to successful authentication across all device types.',
    testApproach: 'Execute login operations with valid credentials on VR, mobile, and web platforms. Record response times using browser dev tools, network monitoring, and automated timing scripts.',
    acceptanceCriteria: [
      'Web login completes within 2 seconds',
      'Mobile login completes within 3 seconds',
      'VR login completes within 4 seconds',
      '95th percentile response time under 5 seconds'
    ]
  },
  {
    id: 'NF-PERF-002',
    title: 'Avatar Rendering Performance',
    category: 'Performance',
    description: 'Evaluate frame rate and rendering quality when displaying multiple avatars in a shared VR/AR space.',
    testApproach: 'Load VR environment with increasing numbers of avatars (5, 10, 20, 50). Monitor frame rate using VR headset performance overlay and external monitoring tools.',
    acceptanceCriteria: [
      'Maintains 90 FPS with up to 10 avatars in VR',
      'Maintains 60 FPS with up to 20 avatars in VR',
      'No visible stuttering or lag',
      'Level of detail (LOD) system activates appropriately'
    ]
  },
  {
    id: 'NF-PERF-003',
    title: 'Real-time Chat Message Latency',
    category: 'Performance',
    description: 'Measure end-to-end latency for text and voice messages in chat system.',
    testApproach: 'Send timestamped messages between two clients. Calculate difference between send time and receive time. Test under various network conditions.',
    acceptanceCriteria: [
      'Text message latency under 500ms',
      'Voice message latency under 200ms',
      'Latency remains consistent under normal load',
      'No message loss occurs'
    ]
  },
  {
    id: 'NF-PERF-004',
    title: 'File Upload/Download Speed',
    category: 'Performance',
    description: 'Measure throughput for file sharing operations across different file sizes and types.',
    testApproach: 'Upload and download files of varying sizes (1MB, 10MB, 50MB, 100MB). Record transfer times and calculate throughput. Test on different network speeds.',
    acceptanceCriteria: [
      '10MB file uploads in under 10 seconds on standard broadband',
      'Download speed matches upload speed',
      'Progress indicators update smoothly',
      'Large files support resume capability'
    ]
  },
  {
    id: 'NF-PERF-005',
    title: 'Meeting Join Time',
    category: 'Performance',
    description: 'Measure time from clicking meeting link to being fully connected with audio/video active.',
    testApproach: 'Automate meeting join process and measure time to first frame and time to audio connection. Test across all device types.',
    acceptanceCriteria: [
      'Web users join within 5 seconds',
      'Mobile users join within 7 seconds',
      'VR users join within 10 seconds',
      'Audio connects before video'
    ]
  },

  // Scalability
  {
    id: 'NF-SCAL-001',
    title: 'Concurrent User Load',
    category: 'Scalability',
    description: 'Test system behavior with increasing numbers of simultaneous users.',
    testApproach: 'Use load testing tools to simulate 100, 500, 1000, 5000, 10000 concurrent users. Monitor response times, error rates, and resource utilization.',
    acceptanceCriteria: [
      'System handles 1000 concurrent users without degradation',
      'Response times increase linearly up to 5000 users',
      'Error rate remains below 0.1%',
      'System remains stable at peak load'
    ]
  },
  {
    id: 'NF-SCAL-002',
    title: 'Meeting Room Capacity',
    category: 'Scalability',
    description: 'Determine maximum number of participants in a single meeting room before quality degrades.',
    testApproach: 'Create meeting rooms with 10, 25, 50, 100, 200 participants. Monitor audio/video quality, latency, and user experience metrics.',
    acceptanceCriteria: [
      'Supports up to 50 participants with full A/V',
      'Supports up to 100 participants with audio only',
      'Graceful degradation beyond capacity',
      'Clear messaging when limits are reached'
    ]
  },
  {
    id: 'NF-SCAL-003',
    title: 'Chat Message Throughput',
    category: 'Scalability',
    description: 'Test chat system capacity under high message volume.',
    testApproach: 'Simulate multiple users sending messages simultaneously. Gradually increase message rate and monitor system behavior.',
    acceptanceCriteria: [
      'Handles 1000 messages per second',
      'Message ordering is preserved',
      'No messages are dropped',
      'Rate limiting activates appropriately'
    ]
  },
  {
    id: 'NF-SCAL-004',
    title: 'File Storage Capacity',
    category: 'Scalability',
    description: 'Verify system behavior as file storage approaches capacity limits.',
    testApproach: 'Upload files until storage quota is reached. Test user notifications, quota enforcement, and cleanup mechanisms.',
    acceptanceCriteria: [
      'Users receive warnings at 80% capacity',
      'Uploads are blocked at 100% capacity',
      'Clear error messages are displayed',
      'Quota information is easily accessible'
    ]
  },
  {
    id: 'NF-SCAL-005',
    title: 'Cross-Device Session Scaling',
    category: 'Scalability',
    description: 'Test system with users accessing from multiple devices simultaneously.',
    testApproach: 'Simulate users with 2-5 active sessions each. Monitor synchronization performance and resource usage.',
    acceptanceCriteria: [
      'Supports up to 3 simultaneous sessions per user',
      'State synchronization occurs within 1 second',
      'No session conflicts occur',
      'Resource usage scales linearly'
    ]
  },

  // Security
  {
    id: 'NF-SEC-001',
    title: 'Authentication Security',
    category: 'Security',
    description: 'Validate authentication mechanisms against common attack vectors.',
    testApproach: 'Attempt brute force attacks, credential stuffing, session hijacking, and token manipulation. Use security testing tools like OWASP ZAP.',
    acceptanceCriteria: [
      'Account lockout after 5 failed attempts',
      'Session tokens are cryptographically secure',
      'Tokens expire after inactivity',
      'MFA cannot be bypassed'
    ]
  },
  {
    id: 'NF-SEC-002',
    title: 'Data Encryption in Transit',
    category: 'Security',
    description: 'Verify all data transmissions are encrypted using secure protocols.',
    testApproach: 'Monitor network traffic using packet analyzers. Verify TLS/SSL usage, certificate validity, and encryption strength.',
    acceptanceCriteria: [
      'All API calls use HTTPS/WSS',
      'TLS 1.2 or higher is enforced',
      'Strong cipher suites are used',
      'No sensitive data in plain text'
    ]
  },
  {
    id: 'NF-SEC-003',
    title: 'File Upload Security',
    category: 'Security',
    description: 'Test file upload functionality for malicious file handling and injection attacks.',
    testApproach: 'Attempt to upload malicious files (executables, scripts, oversized files). Test file type validation, size limits, and content scanning.',
    acceptanceCriteria: [
      'Executable files are rejected',
      'File size limits are enforced',
      'File content is validated',
      'Uploaded files are sandboxed'
    ]
  },
  {
    id: 'NF-SEC-004',
    title: 'API Authorization',
    category: 'Security',
    description: 'Verify API endpoints properly enforce authorization and access controls.',
    testApproach: 'Attempt to access API endpoints without authentication, with invalid tokens, and with insufficient permissions. Test horizontal and vertical privilege escalation.',
    acceptanceCriteria: [
      'Unauthenticated requests are rejected',
      'Users cannot access others\' data',
      'Role-based access control is enforced',
      'Proper HTTP status codes are returned'
    ]
  },
  {
    id: 'NF-SEC-005',
    title: 'Privacy and Data Protection',
    category: 'Security',
    description: 'Ensure user data privacy and compliance with data protection regulations.',
    testApproach: 'Review data collection, storage, and sharing practices. Test data deletion, export, and consent mechanisms.',
    acceptanceCriteria: [
      'Users can export their data',
      'Users can delete their accounts',
      'Consent is obtained for data collection',
      'Data retention policies are enforced'
    ]
  },

  // Accessibility
  {
    id: 'NF-ACC-001',
    title: 'Keyboard Navigation',
    category: 'Accessibility',
    description: 'Verify all interactive elements are accessible via keyboard without mouse.',
    testApproach: 'Navigate entire application using only keyboard (Tab, Enter, Arrow keys, Esc). Test focus indicators, skip links, and keyboard shortcuts.',
    acceptanceCriteria: [
      'All interactive elements are reachable',
      'Focus order is logical',
      'Focus indicators are visible',
      'Keyboard traps are avoided'
    ]
  },
  {
    id: 'NF-ACC-002',
    title: 'Screen Reader Compatibility',
    category: 'Accessibility',
    description: 'Test application with popular screen readers (NVDA, JAWS, VoiceOver).',
    testApproach: 'Navigate application using screen readers. Verify proper ARIA labels, roles, and announcements. Test form validation and error messages.',
    acceptanceCriteria: [
      'All content is announced correctly',
      'Form labels are associated properly',
      'Error messages are descriptive',
      'Dynamic content updates are announced'
    ]
  },
  {
    id: 'NF-ACC-003',
    title: 'Color Contrast and Visual Accessibility',
    category: 'Accessibility',
    description: 'Verify color contrast ratios meet WCAG 2.1 AA standards.',
    testApproach: 'Use automated tools (axe, WAVE) and manual inspection to check contrast ratios. Test with color blindness simulators.',
    acceptanceCriteria: [
      'Text contrast ratio is at least 4.5:1',
      'Large text contrast ratio is at least 3:1',
      'Color is not the only means of conveying information',
      'UI is usable with color blindness'
    ]
  },
  {
    id: 'NF-ACC-004',
    title: 'VR/AR Accessibility Features',
    category: 'Accessibility',
    description: 'Test accessibility features specific to VR/AR environments.',
    testApproach: 'Test comfort settings, motion sickness mitigations, alternative input methods, and audio descriptions in VR/AR.',
    acceptanceCriteria: [
      'Comfort mode reduces motion sickness',
      'Alternative to motion controls available',
      'Audio cues supplement visual information',
      'Text size is adjustable in VR'
    ]
  },
  {
    id: 'NF-ACC-005',
    title: 'Mobile Accessibility',
    category: 'Accessibility',
    description: 'Verify mobile-specific accessibility features and touch target sizes.',
    testApproach: 'Test with mobile screen readers (TalkBack, VoiceOver). Verify touch target sizes, gesture support, and orientation handling.',
    acceptanceCriteria: [
      'Touch targets are at least 44x44 pixels',
      'Gestures have alternatives',
      'Works in portrait and landscape',
      'Zoom is supported where appropriate'
    ]
  }
];
