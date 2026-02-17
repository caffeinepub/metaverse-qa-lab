export interface PipelineStage {
  name: string;
  description: string;
  actions: string[];
  artifacts?: string[];
}

export interface CICDPlan {
  overview: string;
  jenkinsfile: string;
  stages: PipelineStage[];
  reporting: {
    allure: string[];
    extent: string[];
  };
  parameterization: {
    description: string;
    parameters: {
      name: string;
      type: string;
      options: string[];
      description: string;
    }[];
  };
}

export const cicdPlan: CICDPlan = {
  overview: 'Jenkins pipeline for automated execution of the Metaverse QA framework. The pipeline orchestrates test execution across web, mobile, and API layers, generates comprehensive reports, and archives artifacts for traceability.',
  jenkinsfile: `pipeline {
    agent any
    
    parameters {
        choice(name: 'ENVIRONMENT', choices: ['dev', 'staging', 'production'], description: 'Target environment')
        choice(name: 'TEST_SUITE', choices: ['smoke', 'regression', 'e2e', 'all'], description: 'Test suite to execute')
        choice(name: 'BROWSER', choices: ['chrome', 'firefox', 'edge', 'all'], description: 'Browser for web tests')
        choice(name: 'MOBILE_PLATFORM', choices: ['android', 'ios', 'both'], description: 'Mobile platform')
    }
    
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/org/metaverse-qa.git'
            }
        }
        
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
                sh 'pip install -r requirements.txt'
            }
        }
        
        stage('Web Tests') {
            steps {
                sh "npm run test:web -- --env=\${ENVIRONMENT} --suite=\${TEST_SUITE} --browser=\${BROWSER}"
            }
        }
        
        stage('Mobile Tests') {
            steps {
                sh "npm run test:mobile -- --env=\${ENVIRONMENT} --suite=\${TEST_SUITE} --platform=\${MOBILE_PLATFORM}"
            }
        }
        
        stage('API Tests') {
            steps {
                sh "npm run test:api -- --env=\${ENVIRONMENT} --suite=\${TEST_SUITE}"
            }
        }
        
        stage('Generate Reports') {
            steps {
                sh 'allure generate allure-results --clean -o allure-report'
                sh 'npm run report:extent'
            }
        }
        
        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: 'allure-report/**, extent-report/**, screenshots/**, logs/**'
                publishHTML([reportDir: 'allure-report', reportFiles: 'index.html', reportName: 'Allure Report'])
                publishHTML([reportDir: 'extent-report', reportFiles: 'index.html', reportName: 'Extent Report'])
            }
        }
    }
    
    post {
        always {
            junit 'test-results/**/*.xml'
            cleanWs()
        }
    }
}`,
  stages: [
    {
      name: 'Checkout',
      description: 'Clone the test automation repository from version control',
      actions: [
        'Fetch latest code from main branch',
        'Initialize submodules if any',
        'Verify repository integrity'
      ]
    },
    {
      name: 'Install Dependencies',
      description: 'Install all required packages and tools for test execution',
      actions: [
        'Install Node.js dependencies (npm install)',
        'Install Python dependencies (pip install)',
        'Download browser drivers (WebDriver, ChromeDriver)',
        'Set up Appium server',
        'Verify tool versions'
      ]
    },
    {
      name: 'Static Analysis (Optional)',
      description: 'Run linters and static code analysis on test code',
      actions: [
        'Run ESLint on JavaScript/TypeScript test files',
        'Run Pylint on Python test files',
        'Check code formatting',
        'Validate test data files'
      ]
    },
    {
      name: 'Web Tests',
      description: 'Execute Selenium/Playwright tests against web interface',
      actions: [
        'Start Selenium Grid or Playwright browsers',
        'Run smoke/regression/e2e tests based on parameter',
        'Execute tests in parallel across browsers',
        'Capture screenshots on failures',
        'Collect test results and logs'
      ],
      artifacts: ['web-test-results/', 'screenshots/web/', 'logs/web/']
    },
    {
      name: 'Mobile Tests',
      description: 'Execute Appium tests against mobile applications',
      actions: [
        'Start Appium server',
        'Launch Android emulators or iOS simulators',
        'Install app under test',
        'Run mobile test suite',
        'Capture device logs and screenshots',
        'Collect test results'
      ],
      artifacts: ['mobile-test-results/', 'screenshots/mobile/', 'logs/mobile/', 'device-logs/']
    },
    {
      name: 'API Tests',
      description: 'Execute API validation tests against backend services',
      actions: [
        'Run Postman/Newman collections',
        'Execute REST API tests',
        'Validate WebSocket connections',
        'Test rate limiting and error handling',
        'Collect response data and logs'
      ],
      artifacts: ['api-test-results/', 'logs/api/', 'response-data/']
    },
    {
      name: 'Generate Reports',
      description: 'Aggregate test results and generate visual reports',
      actions: [
        'Collect all test results (JUnit XML, JSON)',
        'Generate Allure report from results',
        'Generate Extent report',
        'Create summary statistics',
        'Generate trend charts'
      ],
      artifacts: ['allure-report/', 'extent-report/', 'test-summary.json']
    },
    {
      name: 'Archive Artifacts',
      description: 'Store all test artifacts and publish reports',
      actions: [
        'Archive test reports',
        'Archive screenshots and videos',
        'Archive logs',
        'Publish HTML reports to Jenkins',
        'Upload artifacts to artifact repository',
        'Set build retention policy'
      ],
      artifacts: ['All artifacts from previous stages']
    },
    {
      name: 'Notifications',
      description: 'Send test results to stakeholders',
      actions: [
        'Send email with test summary',
        'Post results to Slack/Teams',
        'Update test management system',
        'Trigger alerts for failures'
      ]
    }
  ],
  reporting: {
    allure: [
      'Rich HTML report with test history and trends',
      'Test categorization by feature, severity, and tags',
      'Detailed test steps with screenshots',
      'Execution timeline and duration metrics',
      'Flaky test detection',
      'Environment and configuration details',
      'Attachments (logs, videos, network traces)'
    ],
    extent: [
      'Interactive HTML dashboard',
      'Test execution statistics and charts',
      'Pass/fail/skip breakdown by suite',
      'Device and browser coverage matrix',
      'Exception and error details',
      'Custom tags and categories',
      'Export to PDF capability'
    ]
  },
  parameterization: {
    description: 'Pipeline supports parameterization to enable flexible test execution across different environments, browsers, devices, and test suites.',
    parameters: [
      {
        name: 'ENVIRONMENT',
        type: 'choice',
        options: ['dev', 'staging', 'production'],
        description: 'Target environment for test execution. Each environment has different base URLs and configurations.'
      },
      {
        name: 'TEST_SUITE',
        type: 'choice',
        options: ['smoke', 'regression', 'e2e', 'all'],
        description: 'Test suite to execute. Smoke for quick validation, regression for full coverage, e2e for workflows, all for complete run.'
      },
      {
        name: 'BROWSER',
        type: 'choice',
        options: ['chrome', 'firefox', 'edge', 'safari', 'all'],
        description: 'Browser for web tests. Select "all" for cross-browser testing.'
      },
      {
        name: 'MOBILE_PLATFORM',
        type: 'choice',
        options: ['android', 'ios', 'both'],
        description: 'Mobile platform for Appium tests. Select "both" for cross-platform testing.'
      },
      {
        name: 'PARALLEL_THREADS',
        type: 'string',
        options: ['1', '2', '4', '8'],
        description: 'Number of parallel threads for test execution. Higher values reduce execution time but require more resources.'
      }
    ]
  }
};
