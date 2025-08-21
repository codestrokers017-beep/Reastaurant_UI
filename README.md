# Restaurant Staff Management System

A modern, responsive React.js application for managing restaurant staff, roles, and operations with a beautiful UI and smooth animations.

## Features

### 🔐 Authentication
- Admin login with phone/email and OTP verification
- Secure session management
- Clean, minimal login interface

### 🎛️ Admin Dashboard
- Modern card-based layout
- Staff management (add, edit, remove staff members)
- Role management with custom permissions
- Overview with statistics and quick actions

### 👥 Staff Management
- Add new staff members with OTP verification
- Edit staff details and roles
- Manage staff permissions and access levels
- View staff statistics and status

### 🎭 Role Management
- Create custom roles (Chef, Waiter, Receptionist, Custom)
- Set specific permissions for each role
- Granular access control (Take Orders, Billing, etc.)

### 🍽️ Role-Based UIs
- **Waiter UI**: Take orders for any table
- **Chef UI**: Monitor kitchen orders and preparation status
- **Receptionist UI**: Manage table assignments and generate bills

### 🎨 Design Features
- Light and dark theme toggle
- Responsive mobile-first design
- Smooth animations with Framer Motion
- Clean, modern UI with Tailwind CSS
- Soft rounded corners and card-based layout

## Tech Stack

- **Frontend**: React.js 18 with TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for consistent iconography
- **State Management**: React Context API
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd restaurant-staff-management
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/           # React components
│   ├── Login.tsx        # Authentication component
│   ├── Dashboard.tsx    # Main dashboard
│   ├── StaffManagement.tsx  # Staff CRUD operations
│   ├── RoleManagement.tsx   # Role management
│   └── role-based/      # Role-specific UIs
│       ├── WaiterUI.tsx
│       ├── ChefUI.tsx
│       └── ReceptionistUI.tsx
├── contexts/            # React Context providers
│   ├── ThemeContext.tsx # Theme management
│   ├── AuthContext.tsx  # Authentication state
│   └── StaffContext.tsx # Staff and role data
├── index.tsx            # Application entry point
├── App.tsx              # Main app component
└── index.css            # Global styles and Tailwind
```

## Usage

### Admin Login
1. Use any phone number or email (demo mode)
2. Enter the OTP (any 4 digits for demo)
3. Access the admin dashboard

### Managing Staff
1. Navigate to Staff Management
2. Click "Add Staff Member"
3. Fill in details and verify phone with OTP
4. Assign roles and permissions

### Creating Roles
1. Go to Role Management
2. Click "Add New Role"
3. Set permissions and access levels
4. Assign roles to staff members

### Role-Based Operations
- **Waiter**: Select tables and take orders
- **Chef**: Monitor order status and update preparation
- **Receptionist**: Manage table assignments and billing

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
```javascript
colors: {
  primary: { /* your colors */ },
  background: { /* your colors */ },
  surface: { /* your colors */ },
  text: { /* your colors */ }
}
```

### Animations
Modify animations in `tailwind.config.js`:
```javascript
animation: {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'slide-up': 'slideUp 0.3s ease-out',
  'scale-in': 'scaleIn 0.2s ease-out',
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
