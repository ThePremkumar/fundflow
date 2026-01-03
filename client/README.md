# FundFlow - Web3 Crowdfunding Platform

<div align="center">
  <img src="src/assets/logo.png" alt="FundFlow Logo" width="120" />
  
  <h3>Decentralized Crowdfunding on the Blockchain</h3>
  
  <p>Launch your campaign, connect with backers worldwide, and raise funds securely using the power of blockchain technology.</p>

  ![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-6.2.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![TailwindCSS](https://img.shields.io/badge/Tailwind-3.2.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
  ![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)
</div>

---

## ✨ Features

### For Campaign Creators
- 🚀 **Create Campaigns** - Launch your fundraising campaign with images, descriptions, and funding goals
- 📊 **Track Progress** - Real-time tracking of funds raised and backer count
- 🗑️ **Manage Campaigns** - Delete campaigns you've created
- 💰 **100% Funds** - Receive all raised funds directly to your wallet (no platform fees)

### For Backers
- 🔍 **Discover Campaigns** - Browse and search through active campaigns
- 💸 **Fund Projects** - Contribute ETH to campaigns you believe in
- 📈 **Track Donations** - View your contribution history
- 🔒 **Secure Transactions** - All transactions secured by blockchain

### Platform Features
- 🌙 **Dark/Light Theme** - Toggle between dark and light modes
- 🔎 **Smart Search** - Search campaigns by title or description
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🦊 **MetaMask Integration** - Easy wallet connection with MetaMask
- ⚡ **Fast & Modern** - Built with Vite for lightning-fast performance

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Styling & design system |
| **Thirdweb SDK** | Web3 integration |
| **Ethers.js** | Ethereum interactions |
| **React Router** | Client-side routing |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MetaMask** browser extension
- **Sepolia ETH** for testing (get from [Sepolia Faucet](https://sepoliafaucet.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Crowdfunding/client
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
# or
yarn build
```

Preview the production build:
```bash
npm run preview
```

---

## 📁 Project Structure

```
client/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, icons, SVGs
│   ├── components/        # Reusable UI components
│   │   ├── CountBox.jsx
│   │   ├── CustomButton.jsx
│   │   ├── DisplayCampaigns.jsx
│   │   ├── FormField.jsx
│   │   ├── FundCard.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── constants/         # Navigation links, configs
│   ├── context/           # React Context for state management
│   ├── pages/             # Page components
│   │   ├── CampaignDetails.jsx
│   │   ├── CreateCampaign.jsx
│   │   ├── Explore.jsx
│   │   ├── Home.jsx
│   │   ├── Profile.jsx
│   │   └── WalletDetails.jsx
│   ├── utils/             # Helper functions
│   ├── App.jsx            # Main app component
│   ├── index.css          # Global styles & design system
│   └── main.jsx           # App entry point
├── index.html             # HTML template
├── tailwind.config.js     # Tailwind configuration
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies & scripts
```

---

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#6366f1` | Buttons, links, accents |
| Success | `#22c55e` | Success states, progress |
| Warning | `#f59e0b` | Warnings, alerts |
| Danger | `#ef4444` | Errors, destructive actions |
| Background | `#0a0a0f` | Dark mode background |
| Card | `#16161f` | Card backgrounds |

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

---

## 🔧 Configuration

### Smart Contract

The platform connects to a deployed smart contract on Sepolia testnet:

```javascript
// src/context/index.jsx
const { contract } = useContract('0xf7B9Cd11558C65BB1627aB9d96179612EA12CA8D');
```

### Thirdweb Client

```javascript
// src/main.jsx
const clientId = "your-thirdweb-client-id";
const activeChain = "sepolia";
```

---

## 📱 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Dashboard with all campaigns |
| Explore | `/explore` | Advanced campaign search & filtering |
| Create Campaign | `/create-campaign` | Create new fundraising campaign |
| Campaign Details | `/campaign-details/:id` | View campaign info & donate |
| Profile | `/profile` | View your campaigns |
| Wallet | `/wallet-details` | Manage wallet connection |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

---

## 🙏 Acknowledgments

- [Thirdweb](https://thirdweb.com/) - Web3 development framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [React](https://reactjs.org/) - JavaScript library for building UIs

---

<div align="center">
  <p>Built with ❤️ for the Web3 community</p>
  <p>
    <a href="#top">⬆️ Back to Top</a>
  </p>
</div>
