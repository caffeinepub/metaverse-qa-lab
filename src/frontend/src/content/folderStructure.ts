export const folderStructure = {
  tree: `metaverse-qa-framework/
├── tests/
│   ├── web/
│   │   ├── smoke/
│   │   │   ├── auth.spec.ts
│   │   │   ├── avatar.spec.ts
│   │   │   └── chat.spec.ts
│   │   ├── regression/
│   │   │   ├── auth/
│   │   │   │   ├── login.spec.ts
│   │   │   │   ├── mfa.spec.ts
│   │   │   │   └── logout.spec.ts
│   │   │   ├── avatar/
│   │   │   │   ├── creation.spec.ts
│   │   │   │   ├── customization.spec.ts
│   │   │   │   └── assets.spec.ts
│   │   │   ├── chat/
│   │   │   │   ├── text-messages.spec.ts
│   │   │   │   ├── private-chat.spec.ts
│   │   │   │   └── voice-chat.spec.ts
│   │   │   ├── files/
│   │   │   │   ├── upload.spec.ts
│   │   │   │   ├── download.spec.ts
│   │   │   │   └── sharing.spec.ts
│   │   │   └── meetings/
│   │   │       ├── scheduling.spec.ts
│   │   │       ├── joining.spec.ts
│   │   │       └── screen-share.spec.ts
│   │   └── e2e/
│   │       ├── onboarding-flow.spec.ts
│   │       ├── meeting-workflow.spec.ts
│   │       └── cross-device-sync.spec.ts
│   ├── mobile/
│   │   ├── smoke/
│   │   │   ├── app-launch.spec.ts
│   │   │   ├── biometric-auth.spec.ts
│   │   │   └── basic-navigation.spec.ts
│   │   ├── regression/
│   │   │   ├── auth/
│   │   │   │   ├── password-login.spec.ts
│   │   │   │   ├── biometric-login.spec.ts
│   │   │   │   └── sso-login.spec.ts
│   │   │   ├── ar/
│   │   │   │   ├── camera-integration.spec.ts
│   │   │   │   ├── ar-overlay.spec.ts
│   │   │   │   └── ar-interactions.spec.ts
│   │   │   ├── chat/
│   │   │   │   ├── text-messages.spec.ts
│   │   │   │   └── media-attachments.spec.ts
│   │   │   └── meetings/
│   │   │       ├── join-meeting.spec.ts
│   │   │       └── mobile-av.spec.ts
│   │   └── e2e/
│   │       ├── install-to-meeting.spec.ts
│   │       └── ar-photo-share.spec.ts
│   └── api/
│       ├── smoke/
│       │   ├── health-check.spec.ts
│       │   ├── auth-endpoint.spec.ts
│       │   └── user-profile.spec.ts
│       ├── regression/
│       │   ├── auth/
│       │   │   ├── login.spec.ts
│       │   │   ├── logout.spec.ts
│       │   │   ├── refresh-token.spec.ts
│       │   │   └── mfa.spec.ts
│       │   ├── users/
│       │   │   ├── crud-operations.spec.ts
│       │   │   ├── profile-update.spec.ts
│       │   │   └── avatar-management.spec.ts
│       │   ├── chat/
│       │   │   ├── send-message.spec.ts
│       │   │   ├── message-history.spec.ts
│       │   │   └── websocket.spec.ts
│       │   ├── files/
│       │   │   ├── upload.spec.ts
│       │   │   ├── download.spec.ts
│       │   │   └── permissions.spec.ts
│       │   └── meetings/
│       │       ├── create-meeting.spec.ts
│       │       ├── join-meeting.spec.ts
│       │       └── meeting-participants.spec.ts
│       └── e2e/
│           ├── user-registration-flow.spec.ts
│           ├── meeting-lifecycle.spec.ts
│           └── file-sharing-workflow.spec.ts
├── data/
│   ├── test-users.json
│   ├── avatar-templates.json
│   ├── test-files/
│   │   ├── documents/
│   │   ├── images/
│   │   └── 3d-models/
│   └── environments/
│       ├── dev.json
│       ├── staging.json
│       └── production.json
├── reports/
│   ├── allure-results/
│   ├── allure-report/
│   ├── extent-report/
│   ├── screenshots/
│   │   ├── web/
│   │   ├── mobile/
│   │   └── api/
│   └── logs/
│       ├── web/
│       ├── mobile/
│       └── api/
├── configs/
│   ├── selenium.config.ts
│   ├── playwright.config.ts
│   ├── appium.config.ts
│   ├── jest.config.js
│   ├── allure.config.js
│   └── extent.config.js
├── utils/
│   ├── helpers/
│   │   ├── auth-helper.ts
│   │   ├── api-helper.ts
│   │   └── data-helper.ts
│   ├── page-objects/
│   │   ├── web/
│   │   │   ├── LoginPage.ts
│   │   │   ├── AvatarPage.ts
│   │   │   └── ChatPage.ts
│   │   └── mobile/
│   │       ├── LoginScreen.ts
│   │       └── ARScreen.ts
│   └── fixtures/
│       ├── user-fixtures.ts
│       └── data-fixtures.ts
├── .github/
│   └── workflows/
│       └── ci.yml
├── Jenkinsfile
├── package.json
├── requirements.txt
├── tsconfig.json
└── README.md`,
  description: 'Structured QA automation framework organized by test layer (web, mobile, API) with dedicated folders for test data, reports, and configurations. Each test layer contains smoke, regression, and end-to-end test suites.'
};
