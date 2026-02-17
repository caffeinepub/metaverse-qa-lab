export interface FunctionalScenario {
  id: string;
  title: string;
  feature: string;
  inputs: string[];
  actions: string[];
  expectedOutcomes: string[];
}

export const functionalScenarios: FunctionalScenario[] = [
  // VR/AR Login and Authentication
  {
    id: 'FS-AUTH-001',
    title: 'VR Headset Login with Valid Credentials',
    feature: 'VR/AR Authentication',
    inputs: ['Valid username', 'Valid password', 'VR headset device'],
    actions: [
      'Launch application on VR headset',
      'Navigate to login screen using VR controllers',
      'Enter username via virtual keyboard',
      'Enter password via virtual keyboard',
      'Select "Login" button'
    ],
    expectedOutcomes: [
      'User is authenticated successfully',
      'User is redirected to VR lobby/home environment',
      'User avatar appears in the metaverse',
      'Session token is created and stored'
    ]
  },
  {
    id: 'FS-AUTH-002',
    title: 'AR Mobile Login with Biometric Authentication',
    feature: 'VR/AR Authentication',
    inputs: ['Registered biometric data', 'Mobile device with AR capability'],
    actions: [
      'Open application on mobile device',
      'Select "Login with Biometrics"',
      'Provide fingerprint/face scan',
      'Wait for authentication response'
    ],
    expectedOutcomes: [
      'Biometric authentication succeeds',
      'User is logged into AR mode',
      'AR overlay is activated',
      'User profile is loaded'
    ]
  },
  {
    id: 'FS-AUTH-003',
    title: 'Web Login with Invalid Credentials',
    feature: 'VR/AR Authentication',
    inputs: ['Invalid username', 'Invalid password', 'Web browser'],
    actions: [
      'Navigate to login page',
      'Enter invalid username',
      'Enter invalid password',
      'Click "Login" button'
    ],
    expectedOutcomes: [
      'Login fails with appropriate error message',
      'User remains on login page',
      'No session is created',
      'Error message is clear and actionable'
    ]
  },
  {
    id: 'FS-AUTH-004',
    title: 'Multi-Factor Authentication Flow',
    feature: 'VR/AR Authentication',
    inputs: ['Valid credentials', 'MFA device/app', 'Any supported device'],
    actions: [
      'Enter valid username and password',
      'Submit login form',
      'Receive MFA prompt',
      'Enter MFA code from authenticator',
      'Submit MFA code'
    ],
    expectedOutcomes: [
      'MFA code is validated',
      'User gains access to platform',
      'Session is marked as fully authenticated',
      'User can access all features'
    ]
  },

  // Avatar Creation and Customization
  {
    id: 'FS-AVT-001',
    title: 'Create New Avatar with Default Settings',
    feature: 'Avatar Creation',
    inputs: ['Authenticated user session', 'No existing avatar'],
    actions: [
      'Navigate to avatar creation screen',
      'Select "Create New Avatar"',
      'Accept default avatar template',
      'Enter avatar name',
      'Save avatar'
    ],
    expectedOutcomes: [
      'Avatar is created with default appearance',
      'Avatar name is stored',
      'Avatar appears in user profile',
      'Avatar is ready for use in metaverse'
    ]
  },
  {
    id: 'FS-AVT-002',
    title: 'Customize Avatar Appearance (Skin, Hair, Clothing)',
    feature: 'Avatar Customization',
    inputs: ['Existing avatar', 'Customization options available'],
    actions: [
      'Open avatar customization panel',
      'Select skin tone from palette',
      'Choose hairstyle and color',
      'Select clothing items',
      'Preview changes in 3D view',
      'Save customizations'
    ],
    expectedOutcomes: [
      'All customizations are applied to avatar',
      'Changes are visible in real-time preview',
      'Customizations persist after save',
      'Avatar updates across all devices'
    ]
  },
  {
    id: 'FS-AVT-003',
    title: 'Upload Custom Avatar Asset',
    feature: 'Avatar Customization',
    inputs: ['Valid 3D model file (GLB/FBX)', 'File size within limits'],
    actions: [
      'Navigate to custom asset upload',
      'Select file from device',
      'Upload file',
      'Wait for processing',
      'Apply custom asset to avatar'
    ],
    expectedOutcomes: [
      'File uploads successfully',
      'Asset is validated and processed',
      'Custom asset appears in avatar inventory',
      'Asset can be applied to avatar'
    ]
  },

  // Real-time Chat
  {
    id: 'FS-CHT-001',
    title: 'Send Text Message in Public Chat',
    feature: 'Real-time Chat',
    inputs: ['Active session', 'Public chat room', 'Text message'],
    actions: [
      'Open chat interface',
      'Type message in input field',
      'Press send button',
      'Observe message delivery'
    ],
    expectedOutcomes: [
      'Message appears in chat window',
      'Message is visible to all participants',
      'Timestamp is displayed',
      'Sender name/avatar is shown'
    ]
  },
  {
    id: 'FS-CHT-002',
    title: 'Send Private Direct Message',
    feature: 'Real-time Chat',
    inputs: ['Two authenticated users', 'Private chat channel'],
    actions: [
      'Select user from contact list',
      'Open private chat',
      'Type and send message',
      'Verify delivery'
    ],
    expectedOutcomes: [
      'Message is delivered only to recipient',
      'Message appears in private chat thread',
      'Read receipts are displayed (if enabled)',
      'Message is encrypted end-to-end'
    ]
  },
  {
    id: 'FS-CHT-003',
    title: 'Voice Chat in VR Meeting Room',
    feature: 'Real-time Chat',
    inputs: ['VR headset with microphone', 'Active meeting room'],
    actions: [
      'Join VR meeting room',
      'Enable microphone',
      'Speak into microphone',
      'Observe audio transmission indicator'
    ],
    expectedOutcomes: [
      'Voice is transmitted to other participants',
      'Audio quality is clear',
      'Speaking indicator shows active speaker',
      'Spatial audio works correctly in VR'
    ]
  },

  // File Sharing
  {
    id: 'FS-FIL-001',
    title: 'Upload and Share Document File',
    feature: 'File Sharing',
    inputs: ['Document file (PDF, DOCX)', 'File size within limit', 'Target chat/room'],
    actions: [
      'Click file upload button',
      'Select file from device',
      'Add optional description',
      'Confirm upload',
      'Share to chat/room'
    ],
    expectedOutcomes: [
      'File uploads successfully',
      'Upload progress is displayed',
      'File appears in shared files list',
      'Other users can download file'
    ]
  },
  {
    id: 'FS-FIL-002',
    title: 'Download Shared File',
    feature: 'File Sharing',
    inputs: ['Shared file in chat/room', 'Download permissions'],
    actions: [
      'Locate shared file in interface',
      'Click download button',
      'Select download location',
      'Wait for download completion'
    ],
    expectedOutcomes: [
      'File downloads successfully',
      'Downloaded file is not corrupted',
      'File matches original upload',
      'Download progress is shown'
    ]
  },
  {
    id: 'FS-FIL-003',
    title: 'Share 3D Model in VR Space',
    feature: 'File Sharing',
    inputs: ['3D model file', 'VR environment', 'Sharing permissions'],
    actions: [
      'Upload 3D model file',
      'Place model in VR space',
      'Set sharing permissions',
      'Notify participants'
    ],
    expectedOutcomes: [
      '3D model appears in VR environment',
      'All participants can view model',
      'Model is interactive (rotate, scale)',
      'Model persists in space'
    ]
  },

  // Meeting Integrations
  {
    id: 'FS-MTG-001',
    title: 'Schedule Meeting with Calendar Integration',
    feature: 'Meeting Integration',
    inputs: ['Calendar access', 'Meeting details', 'Participant list'],
    actions: [
      'Open meeting scheduler',
      'Select date and time',
      'Add participants',
      'Set meeting title and agenda',
      'Send invitations'
    ],
    expectedOutcomes: [
      'Meeting is created in calendar',
      'Invitations are sent to participants',
      'Meeting link is generated',
      'Reminders are scheduled'
    ]
  },
  {
    id: 'FS-MTG-002',
    title: 'Join Meeting from Mobile Device',
    feature: 'Meeting Integration',
    inputs: ['Meeting invitation/link', 'Mobile device', 'Active internet'],
    actions: [
      'Click meeting link',
      'Launch application',
      'Grant camera/microphone permissions',
      'Join meeting room'
    ],
    expectedOutcomes: [
      'User joins meeting successfully',
      'Audio and video are working',
      'User appears in participant list',
      'User can interact with meeting features'
    ]
  },
  {
    id: 'FS-MTG-003',
    title: 'Screen Sharing in Web Meeting',
    feature: 'Meeting Integration',
    inputs: ['Active meeting', 'Web browser', 'Screen sharing permissions'],
    actions: [
      'Click "Share Screen" button',
      'Select screen/window to share',
      'Confirm sharing',
      'Present content'
    ],
    expectedOutcomes: [
      'Screen is shared with participants',
      'Shared content is visible to all',
      'Frame rate is acceptable',
      'User can stop sharing anytime'
    ]
  },

  // Cross-Device Compatibility
  {
    id: 'FS-XDV-001',
    title: 'Start Session on VR, Continue on Mobile',
    feature: 'Cross-Device',
    inputs: ['VR headset', 'Mobile device', 'Same user account'],
    actions: [
      'Login and start activity on VR',
      'Save/sync progress',
      'Logout from VR',
      'Login on mobile device',
      'Resume activity'
    ],
    expectedOutcomes: [
      'Session state is preserved',
      'User can continue from where they left off',
      'Data is synchronized across devices',
      'No data loss occurs'
    ]
  },
  {
    id: 'FS-XDV-002',
    title: 'Simultaneous Multi-Device Access',
    feature: 'Cross-Device',
    inputs: ['Web browser', 'Mobile device', 'Same user account'],
    actions: [
      'Login on web browser',
      'Login on mobile device simultaneously',
      'Perform actions on both devices',
      'Observe synchronization'
    ],
    expectedOutcomes: [
      'Both sessions remain active',
      'Changes sync in real-time',
      'No conflicts occur',
      'User experience is consistent'
    ]
  },
  {
    id: 'FS-XDV-003',
    title: 'Cross-Platform Meeting Participation',
    feature: 'Cross-Device',
    inputs: ['VR user', 'Web user', 'Mobile user', 'Same meeting'],
    actions: [
      'VR user joins meeting',
      'Web user joins meeting',
      'Mobile user joins meeting',
      'All users interact in meeting'
    ],
    expectedOutcomes: [
      'All users can see and hear each other',
      'Features work across all platforms',
      'No platform has degraded experience',
      'Interactions are seamless'
    ]
  }
];

export const featureGroups = [
  'VR/AR Authentication',
  'Avatar Creation',
  'Avatar Customization',
  'Real-time Chat',
  'File Sharing',
  'Meeting Integration',
  'Cross-Device'
];
