# SaaS Contracts Dashboard

A modern, responsive contract management dashboard built with React and Tailwind CSS. This application provides a comprehensive interface for managing contracts with features like search, filtering, pagination, and detailed contract analysis.

## 🚀 Features

### Authentication
- Mock login system (password: `test123`)
- JWT token simulation with localStorage
- Protected routes with automatic redirects

### Dashboard
- Clean, modern sidebar navigation
- Contracts table with sorting and filtering
- Search functionality (by contract name or parties)
- Status filters (Active, Expired, Renewal Due)
- Risk level filters (Low, Medium, High)
- Pagination (10 contracts per page)

### Contract Details
- Comprehensive contract metadata display
- Tabbed interface (Overview, Clauses, AI Insights)
- AI-powered risk analysis and recommendations
- Evidence panel with relevance scoring
- Responsive design for all screen sizes

### File Upload
- Drag & drop interface
- Multiple file selection
- Upload progress simulation
- File status tracking (pending, uploading, success, error)
- Supported formats: PDF, DOC, DOCX

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1 with functional components and hooks
- **Styling**: Tailwind CSS 3.2.7 with custom components
- **Routing**: React Router DOM 6.8.1
- **State Management**: Context API (AuthContext, ContractsContext)
- **Build Tool**: Vite 7.1.2
- **Icons**: Heroicons (via SVG)

## 📁 Project Structure

```
saas-dashboard/
├── public/
│   └── contracts.json          # Mock API data
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── ContractTable.jsx
│   │   ├── Filters.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Sidebar.jsx
│   │   └── UploadModal.jsx
│   ├── context/               # State management
│   │   ├── AuthContext.jsx
│   │   └── ContractsContext.jsx
│   ├── pages/                 # Main application pages
│   │   ├── ContractDetail.jsx
│   │   ├── Dashboard.jsx
│   │   └── Login.jsx
│   ├── App.jsx               # Main app with routing
│   ├── main.jsx              # React entry point
│   └── index.css             # Tailwind imports & custom styles
├── package.json
└── tailwind.config.js
```

## 🚦 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd saas-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Login Credentials
- **Username**: Any username (e.g., `admin`, `user`, `demo`)
- **Password**: `test123`

## 🎯 Usage

### Navigation
- **Login**: Enter any username with password `test123`
- **Dashboard**: View all contracts with search and filtering
- **Contract Details**: Click any contract row to view detailed information
- **Upload**: Click "Upload Contract" in the sidebar to simulate file uploads
- **Logout**: Click user profile dropdown in the top-right corner

### Features Demo
1. **Search**: Type in the search bar to filter by contract name or parties
2. **Filters**: Use dropdown filters for status and risk levels
3. **Pagination**: Navigate through contract pages
4. **Contract Details**: Explore tabs for overview, clauses, and AI insights
5. **Evidence Panel**: Click "Evidence" to view contract snippets
6. **File Upload**: Drag & drop files or click to browse

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

#### AuthContext
Manages user authentication state and provides login/logout functionality.

#### ContractsContext
Handles contract data fetching, filtering, search, and pagination logic.

#### Dashboard
Main application interface with sidebar navigation and contract management.

#### ContractDetail
Detailed view with tabbed interface for contract analysis.

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Loading States**: Spinners and skeleton screens
- **Error Handling**: User-friendly error messages
- **Empty States**: Helpful messages when no data is available
- **Hover Effects**: Interactive feedback on clickable elements
- **Smooth Transitions**: CSS transitions for better UX

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Deploy with default settings

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload `dist` folder to Netlify
3. Configure redirects for SPA routing

## 📊 Mock Data

The application uses mock data from `public/contracts.json` with 5 sample contracts including:
- Software licenses
- Service agreements
- Employment contracts
- Vendor agreements
- Partnership agreements

Each contract includes metadata, clauses, AI insights, and evidence snippets.

## 🔮 Future Enhancements

- Real backend API integration
- Advanced filtering and sorting options
- Contract templates and document generation
- Email notifications for contract renewals
- Advanced analytics and reporting
- Multi-tenant support
- Real-time collaboration features

## 📄 License

This project is created for educational purposes as part of a UI/UX developer assignment.

## 🤝 Contributing

This is an assignment project, but feedback and suggestions are welcome!

---

**Demo Credentials**: Username: `demo` | Password: `test123`
