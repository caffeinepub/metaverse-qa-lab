export interface TestCase {
  id: string;
  title: string;
  feature: string;
  technique: 'Equivalence Partitioning' | 'Boundary Value Analysis' | 'Workflow Validation';
  priority: 'High' | 'Medium' | 'Low';
  preconditions: string[];
  testData: string[];
  steps: string[];
  expectedResults: string[];
}

export const testCases: TestCase[] = [
  // Equivalence Partitioning
  {
    id: 'TC-EP-001',
    title: 'Login with Valid Username Formats',
    feature: 'VR/AR Authentication',
    technique: 'Equivalence Partitioning',
    priority: 'High',
    preconditions: ['Application is accessible', 'Test accounts exist'],
    testData: [
      'Valid email: user@example.com',
      'Valid alphanumeric: user123',
      'Valid with special chars: user_name'
    ],
    steps: [
      'Navigate to login page',
      'Enter username from test data',
      'Enter valid password',
      'Click Login button',
      'Observe result'
    ],
    expectedResults: [
      'All valid username formats are accepted',
      'Authentication succeeds',
      'User is redirected to home page',
      'No error messages appear'
    ]
  },
  {
    id: 'TC-EP-002',
    title: 'Avatar Name Input Validation',
    feature: 'Avatar Creation',
    technique: 'Equivalence Partitioning',
    priority: 'Medium',
    preconditions: ['User is authenticated', 'Avatar creation screen is open'],
    testData: [
      'Valid: "JohnDoe" (alphanumeric)',
      'Valid: "John Doe" (with space)',
      'Invalid: "J" (too short)',
      'Invalid: "A".repeat(100) (too long)',
      'Invalid: "<script>" (special chars)'
    ],
    steps: [
      'Enter avatar name from test data',
      'Attempt to save',
      'Observe validation response'
    ],
    expectedResults: [
      'Valid names are accepted',
      'Invalid names show appropriate error',
      'Error messages are clear',
      'Form prevents submission of invalid data'
    ]
  },
  {
    id: 'TC-EP-003',
    title: 'File Upload Type Validation',
    feature: 'File Sharing',
    technique: 'Equivalence Partitioning',
    priority: 'High',
    preconditions: ['User is in chat/meeting', 'File upload is available'],
    testData: [
      'Valid: document.pdf',
      'Valid: image.jpg',
      'Valid: model.glb',
      'Invalid: malware.exe',
      'Invalid: script.js'
    ],
    steps: [
      'Click file upload button',
      'Select file from test data',
      'Confirm upload',
      'Observe result'
    ],
    expectedResults: [
      'Valid file types are accepted',
      'Invalid file types are rejected',
      'Clear error message for rejected files',
      'No security vulnerabilities'
    ]
  },

  // Boundary Value Analysis
  {
    id: 'TC-BVA-001',
    title: 'Password Length Boundary Testing',
    feature: 'VR/AR Authentication',
    technique: 'Boundary Value Analysis',
    priority: 'High',
    preconditions: ['Registration/password change form is accessible'],
    testData: [
      '7 characters (below minimum)',
      '8 characters (minimum)',
      '9 characters (minimum + 1)',
      '63 characters (maximum - 1)',
      '64 characters (maximum)',
      '65 characters (above maximum)'
    ],
    steps: [
      'Enter password with specified length',
      'Submit form',
      'Observe validation result'
    ],
    expectedResults: [
      'Passwords below minimum are rejected',
      'Passwords at minimum are accepted',
      'Passwords at maximum are accepted',
      'Passwords above maximum are rejected',
      'Appropriate error messages shown'
    ]
  },
  {
    id: 'TC-BVA-002',
    title: 'Meeting Participant Limit Testing',
    feature: 'Meeting Integration',
    technique: 'Boundary Value Analysis',
    priority: 'High',
    preconditions: ['Meeting room is created', 'Multiple test accounts available'],
    testData: [
      '49 participants (below limit)',
      '50 participants (at limit)',
      '51 participants (above limit)'
    ],
    steps: [
      'Add participants up to test value',
      'Attempt to join meeting',
      'Observe system behavior'
    ],
    expectedResults: [
      'Participants below limit join successfully',
      'Participant at limit joins successfully',
      'Participant above limit receives "room full" message',
      'System remains stable at capacity'
    ]
  },
  {
    id: 'TC-BVA-003',
    title: 'File Size Upload Limits',
    feature: 'File Sharing',
    technique: 'Boundary Value Analysis',
    priority: 'High',
    preconditions: ['User has upload permissions', 'Test files prepared'],
    testData: [
      '99 MB file (below limit)',
      '100 MB file (at limit)',
      '101 MB file (above limit)'
    ],
    steps: [
      'Select file of specified size',
      'Initiate upload',
      'Monitor upload process',
      'Observe result'
    ],
    expectedResults: [
      'Files below limit upload successfully',
      'File at limit uploads successfully',
      'File above limit is rejected',
      'Clear error message for oversized files'
    ]
  },
  {
    id: 'TC-BVA-004',
    title: 'Chat Message Length Boundaries',
    feature: 'Real-time Chat',
    technique: 'Boundary Value Analysis',
    priority: 'Medium',
    preconditions: ['User is in active chat'],
    testData: [
      '1 character',
      '1000 characters (at limit)',
      '1001 characters (above limit)'
    ],
    steps: [
      'Type message of specified length',
      'Attempt to send',
      'Observe result'
    ],
    expectedResults: [
      'Messages within limit are sent',
      'Messages at limit are sent',
      'Messages above limit are truncated or rejected',
      'Character counter is displayed'
    ]
  },

  // Workflow Validation
  {
    id: 'TC-WF-001',
    title: 'End-to-End User Onboarding Flow',
    feature: 'Cross-Device',
    technique: 'Workflow Validation',
    priority: 'High',
    preconditions: ['New user account', 'All devices available'],
    testData: ['New user credentials', 'Avatar customization data'],
    steps: [
      'Register new account on web',
      'Verify email',
      'Complete profile setup',
      'Create and customize avatar',
      'Login on mobile device',
      'Verify avatar appears',
      'Login on VR headset',
      'Complete VR tutorial',
      'Join first meeting'
    ],
    expectedResults: [
      'Registration completes successfully',
      'Email verification works',
      'Avatar is created and synced',
      'User can login on all devices',
      'Data is consistent across devices',
      'Tutorial guides user effectively',
      'User successfully joins meeting'
    ]
  },
  {
    id: 'TC-WF-002',
    title: 'Cross-Device Meeting Participation Workflow',
    feature: 'Cross-Device',
    technique: 'Workflow Validation',
    priority: 'High',
    preconditions: ['Three users with different devices', 'Meeting scheduled'],
    testData: [
      'User A: VR headset',
      'User B: Web browser',
      'User C: Mobile device'
    ],
    steps: [
      'User A joins meeting from VR',
      'User B joins meeting from web',
      'User C joins meeting from mobile',
      'User A shares 3D model in VR space',
      'User B shares screen from web',
      'User C sends chat message',
      'All users interact with shared content',
      'User A initiates voice chat',
      'All users participate in discussion',
      'Meeting is recorded',
      'All users leave meeting',
      'Recording is accessible to all'
    ],
    expectedResults: [
      'All users join successfully',
      'Each user sees others\' avatars',
      '3D model is visible to all',
      'Screen share works across devices',
      'Chat messages appear for everyone',
      'Voice chat works for all participants',
      'Recording captures all interactions',
      'Recording is available post-meeting',
      'No device has degraded experience'
    ]
  },
  {
    id: 'TC-WF-003',
    title: 'File Sharing and Collaboration Workflow',
    feature: 'File Sharing',
    technique: 'Workflow Validation',
    priority: 'Medium',
    preconditions: ['Two users in shared workspace', 'Files prepared'],
    testData: ['Document file', 'Image file', '3D model file'],
    steps: [
      'User 1 uploads document to shared space',
      'User 2 receives notification',
      'User 2 downloads and views document',
      'User 2 uploads annotated version',
      'User 1 receives notification',
      'User 1 uploads image file',
      'Both users view image simultaneously',
      'User 1 uploads 3D model',
      'Both users view model in VR/AR',
      'Users collaborate on model placement',
      'Final version is saved'
    ],
    expectedResults: [
      'All uploads succeed',
      'Notifications are timely',
      'Downloads are successful',
      'Version history is maintained',
      'Real-time viewing works',
      '3D model renders correctly',
      'Collaboration is seamless',
      'Final state is saved correctly'
    ]
  },
  {
    id: 'TC-WF-004',
    title: 'Avatar Customization and Social Interaction',
    feature: 'Avatar Customization',
    technique: 'Workflow Validation',
    priority: 'Medium',
    preconditions: ['User has basic avatar', 'Social space is accessible'],
    testData: ['Customization options', 'Custom assets'],
    steps: [
      'Open avatar customization',
      'Change appearance (skin, hair, clothing)',
      'Preview changes in 3D',
      'Save customizations',
      'Upload custom accessory',
      'Apply custom accessory to avatar',
      'Enter social VR space',
      'Interact with other avatars',
      'Verify avatar appears correctly to others',
      'Test avatar animations and gestures',
      'Take avatar photo',
      'Share photo to profile'
    ],
    expectedResults: [
      'All customizations apply correctly',
      'Preview matches final result',
      'Custom assets upload successfully',
      'Avatar updates in real-time',
      'Other users see updated avatar',
      'Animations work properly',
      'Photo captures avatar accurately',
      'Sharing works across platforms'
    ]
  },
  {
    id: 'TC-WF-005',
    title: 'Session Continuity Across Devices',
    feature: 'Cross-Device',
    technique: 'Workflow Validation',
    priority: 'High',
    preconditions: ['User account', 'Multiple devices available'],
    testData: ['User credentials', 'Test content'],
    steps: [
      'Login on web browser',
      'Start customizing avatar',
      'Join a chat room',
      'Send several messages',
      'Upload a file',
      'Logout from web',
      'Login on mobile device',
      'Verify avatar customization is present',
      'Verify chat history is available',
      'Verify uploaded file is accessible',
      'Continue chat conversation',
      'Logout from mobile',
      'Login on VR headset',
      'Verify all previous actions are synced',
      'Complete workflow in VR'
    ],
    expectedResults: [
      'Login succeeds on all devices',
      'Avatar state is preserved',
      'Chat history is synchronized',
      'Files are accessible everywhere',
      'No data loss occurs',
      'Session state is consistent',
      'User experience is seamless',
      'Sync happens within acceptable time'
    ]
  }
];

export const features = [
  'VR/AR Authentication',
  'Avatar Creation',
  'Avatar Customization',
  'Real-time Chat',
  'File Sharing',
  'Meeting Integration',
  'Cross-Device'
];

export const techniques = [
  'Equivalence Partitioning',
  'Boundary Value Analysis',
  'Workflow Validation'
];
