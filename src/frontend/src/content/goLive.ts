export const goLiveContent = {
  title: "Go Live",
  subtitle: "Deploy Your Metaverse QA Lab to the Internet Computer",
  description: "Follow these steps to deploy your application to the Internet Computer mainnet and make it accessible to users worldwide.",
  
  prerequisites: {
    title: "Prerequisites",
    items: [
      {
        label: "DFX SDK",
        description: "Install the DFINITY Canister SDK (dfx). Visit dfinity.org/developers for installation instructions.",
        command: "sh -ci \"$(curl -fsSL https://internetcomputer.org/install.sh)\""
      },
      {
        label: "ICP Identity",
        description: "Create or import an identity with ICP tokens for deployment cycles. Use 'dfx identity' commands to manage identities.",
        command: "dfx identity new <identity-name>"
      },
      {
        label: "Cycles Wallet",
        description: "Ensure your identity has a cycles wallet with sufficient cycles for deployment (typically 1-2 trillion cycles for initial deployment).",
        command: "dfx wallet balance"
      }
    ]
  },
  
  localDeploy: {
    title: "Local Deployment",
    description: "Test your application locally before deploying to mainnet.",
    steps: [
      {
        label: "Start Local Replica",
        description: "Start a local Internet Computer replica for testing",
        command: "dfx start --clean --background"
      },
      {
        label: "Deploy Locally",
        description: "Deploy all canisters to your local replica",
        command: "dfx deploy"
      },
      {
        label: "Access Local App",
        description: "Open the local canister URL shown in the terminal output (typically http://localhost:4943/?canisterId=...)"
      }
    ]
  },
  
  mainnetDeploy: {
    title: "Mainnet Deployment",
    description: "Deploy your application to the Internet Computer mainnet for production use.",
    steps: [
      {
        label: "Create Canisters",
        description: "Create canister placeholders on the mainnet",
        command: "dfx canister create --all --network ic"
      },
      {
        label: "Build for Production",
        description: "Build optimized production bundles",
        command: "dfx build --network ic"
      },
      {
        label: "Deploy to Mainnet",
        description: "Deploy all canisters to the Internet Computer mainnet",
        command: "dfx deploy --network ic"
      },
      {
        label: "Note Canister IDs",
        description: "Save the canister IDs from the output. Your frontend will be accessible at https://<canister-id>.ic0.app"
      }
    ]
  },
  
  verification: {
    title: "Post-Deployment Verification",
    checklist: [
      "Open your frontend canister URL (https://<canister-id>.ic0.app) in a browser",
      "Verify all sections load correctly (Functional, Non-Functional, Test Cases, etc.)",
      "Test navigation between sections using the top navigation menu",
      "Check that all interactive elements (accordions, tabs, buttons) work as expected",
      "Verify the application works on both desktop and mobile devices",
      "Test in multiple browsers (Chrome, Firefox, Safari) for compatibility",
      "Monitor canister cycles balance and set up top-up alerts if needed"
    ]
  },
  
  quickCommands: {
    title: "Quick Command Reference",
    local: "dfx start --clean --background && dfx deploy",
    mainnet: "dfx canister create --all --network ic && dfx build --network ic && dfx deploy --network ic"
  }
};
