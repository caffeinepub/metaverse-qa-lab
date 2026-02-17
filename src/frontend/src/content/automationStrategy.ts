export interface AutomationLayer {
  name: string;
  description: string;
  tools: string[];
  entryPoints: string[];
  suiteGroups: {
    name: string;
    description: string;
    examples: string[];
  }[];
}

export const automationStrategy: AutomationLayer[] = [
  {
    name: 'Web Automation (Selenium/Playwright)',
    description: 'Black-box testing of web interface through browser automation. Tests interact with the application as a user would, validating UI behavior, navigation, and user workflows without access to internal code.',
    tools: ['Selenium WebDriver', 'Playwright', 'Cypress (alternative)'],
    entryPoints: [
      'DOM elements (buttons, inputs, links) identified by CSS selectors, XPath, or accessibility attributes',
      'URL routes and navigation paths',
      'Browser APIs (localStorage, sessionStorage, cookies) for state validation',
      'Network requests/responses via browser DevTools Protocol',
      'Visual elements via screenshot comparison'
    ],
    suiteGroups: [
      {
        name: 'Smoke Tests',
        description: 'Quick validation of critical paths to ensure basic functionality works',
        examples: [
          'Login with valid credentials',
          'Navigate to main dashboard',
          'Create new avatar',
          'Send a chat message',
          'Upload a small file'
        ]
      },
      {
        name: 'Regression Tests',
        description: 'Comprehensive test coverage of all features to catch breaking changes',
        examples: [
          'All authentication scenarios (valid, invalid, MFA)',
          'Complete avatar customization workflows',
          'All chat features (text, emoji, mentions)',
          'File upload/download for all supported types',
          'Meeting scheduling and joining',
          'Cross-browser compatibility checks'
        ]
      },
      {
        name: 'End-to-End Tests',
        description: 'Full user journeys spanning multiple features and pages',
        examples: [
          'New user onboarding flow',
          'Complete meeting lifecycle (schedule, join, interact, leave)',
          'Collaborative file sharing workflow',
          'Avatar creation to social interaction journey'
        ]
      }
    ]
  },
  {
    name: 'Mobile Automation (Appium)',
    description: 'Black-box testing of mobile applications (iOS/Android) through device automation. Tests interact with native and hybrid mobile interfaces using touch gestures, device sensors, and mobile-specific features.',
    tools: ['Appium', 'Appium Inspector', 'Android Studio Emulator', 'Xcode Simulator'],
    entryPoints: [
      'UI elements identified by accessibility ID, resource ID, XPath, or class name',
      'Touch gestures (tap, swipe, pinch, long-press)',
      'Device capabilities (camera, microphone, GPS, accelerometer)',
      'Mobile-specific features (push notifications, deep links)',
      'App state (foreground, background, terminated)',
      'Network conditions (WiFi, cellular, offline)'
    ],
    suiteGroups: [
      {
        name: 'Smoke Tests',
        description: 'Essential mobile functionality validation',
        examples: [
          'App launches successfully',
          'Login with biometric authentication',
          'Basic navigation works',
          'Camera permission flow',
          'Push notification received'
        ]
      },
      {
        name: 'Regression Tests',
        description: 'Full mobile feature coverage',
        examples: [
          'All authentication methods (password, biometric, SSO)',
          'AR features and camera integration',
          'Mobile chat with media attachments',
          'File upload from device storage',
          'Meeting join from mobile',
          'Orientation changes (portrait/landscape)',
          'Background/foreground transitions',
          'Different screen sizes and resolutions'
        ]
      },
      {
        name: 'End-to-End Tests',
        description: 'Complete mobile user journeys',
        examples: [
          'Install app, register, complete onboarding',
          'Receive meeting notification, join, participate',
          'Take photo with AR overlay, share to chat',
          'Cross-device workflow (start on mobile, continue on web)'
        ]
      }
    ]
  },
  {
    name: 'API Validation',
    description: 'Black-box testing of backend services through public API endpoints. Tests validate request/response contracts, data integrity, error handling, and business logic without accessing internal implementation.',
    tools: ['Postman/Newman', 'REST Assured', 'Pytest with requests', 'JMeter (for load)'],
    entryPoints: [
      'REST API endpoints (HTTP methods: GET, POST, PUT, DELETE, PATCH)',
      'WebSocket connections for real-time features',
      'GraphQL queries and mutations (if applicable)',
      'Request headers (authentication tokens, content-type)',
      'Request body payloads (JSON, form-data, multipart)',
      'Response status codes, headers, and body',
      'API rate limits and throttling behavior'
    ],
    suiteGroups: [
      {
        name: 'Smoke Tests',
        description: 'Core API health checks',
        examples: [
          'Health/status endpoint returns 200',
          'Authentication endpoint accepts valid credentials',
          'User profile endpoint returns data',
          'Chat message POST succeeds',
          'File upload endpoint accepts file'
        ]
      },
      {
        name: 'Regression Tests',
        description: 'Comprehensive API contract validation',
        examples: [
          'All authentication endpoints (login, logout, refresh, MFA)',
          'CRUD operations for all resources (users, avatars, messages, files, meetings)',
          'Input validation (required fields, data types, formats)',
          'Error responses (400, 401, 403, 404, 500)',
          'Pagination and filtering',
          'Data consistency across related endpoints',
          'Rate limiting enforcement',
          'WebSocket message delivery'
        ]
      },
      {
        name: 'End-to-End Tests',
        description: 'Multi-step API workflows',
        examples: [
          'User registration → email verification → profile setup',
          'Create meeting → invite participants → join → send messages → leave',
          'Upload file → share to chat → download by another user',
          'Create avatar → customize → save → retrieve in different session'
        ]
      }
    ]
  }
];
