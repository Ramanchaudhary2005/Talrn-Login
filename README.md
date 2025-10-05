# Talrn Login - React Assessment

A React application that replicates the Talrn.com home page and join/login flow with email OTP verification.

## Features

### 🏠 Home Page (`/`)
- Modern, responsive design with gradient backgrounds
- Hero section with animated floating cards
- Features section highlighting key benefits
- Statistics section with impressive numbers
- Call-to-action sections
- Professional footer with links

### 🔐 Join Page (`/join`)
- Two-step registration process
- **Step 1**: Account details form with validation
  - First Name, Last Name, Email, Password, Confirm Password
  - Real-time form validation
  - Password strength requirements
- **Step 2**: Email OTP verification
  - 6-digit OTP input
  - Resend OTP functionality
  - Email simulation (for demo purposes)

### ✅ Success Page (`/success`)
- Animated success confirmation
- Feature highlights for new users
- Call-to-action buttons
- Professional completion flow

## Technical Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Form Validation**: Comprehensive client-side validation
- **Email OTP Simulation**: Mock email sending and verification
- **Modern UI/UX**: Beautiful gradients, animations, and transitions
- **React Router**: Seamless navigation between pages
- **Toast Notifications**: User feedback for actions
- **Loading States**: Proper loading indicators during async operations

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn
- MongoDB running locally or a MongoDB Atlas connection string

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   npm run server:install
   ```

2. **Configure backend environment (.env):**
   Create `server/.env` by copying and filling `server/.env` values.
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/talrn_login
   GMAIL_USER=youraddress@gmail.com
   GMAIL_APP_PASSWORD=your_app_password
   ```
   Note: For Gmail, enable 2FA and create an "App password". Use that value in `GMAIL_APP_PASSWORD`.

3. **Start the development servers (frontend + backend):**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

### Backend-only

- Start backend with nodemon
  ```bash
  npm run server:dev
  ```
- Health check
  ```bash
  curl http://localhost:5000/health
  ```

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── HomePage.js          # Main landing page
│   ├── HomePage.css         # Home page styles
│   ├── JoinPage.js          # Registration/OTP page
│   ├── JoinPage.css         # Join page styles
│   ├── SuccessPage.js       # Registration success page
│   └── SuccessPage.css      # Success page styles
├── App.js                   # Main app component with routing
├── App.css                  # Global styles
├── index.js                 # App entry point
└── index.css                # Base styles
```

## Usage

### Registration Flow

1. **Visit Home Page**: Navigate to `/` to see the landing page
2. **Click "Join Now"**: This takes you to `/join`
3. **Fill Registration Form**: Complete the account details
4. **Verify Email**: Enter the 6-digit OTP (any 6 digits work for demo)
5. **Success**: You'll be redirected to the success page

### Demo OTP
For demonstration purposes, any 6-digit number will work as a valid OTP.

## Customization

### Colors
The app uses a consistent color scheme with gradients:
- Primary: `#667eea` to `#764ba2`
- Success: `#10b981` to `#059669`
- Text: `#1f2937` (dark), `#6b7280` (medium), `#9ca3af` (light)

### Styling
All components use CSS modules with responsive design principles. The design is mobile-first and scales up to desktop.

## API Integration

The backend is available at `http://localhost:5000` with these endpoints:

- `POST /api/auth/signup/request-otp`
  - body: `{ email, name, password }`
  - action: Creates/updates a user draft, generates a 6-digit OTP, emails via Gmail SMTP, stores OTP in MongoDB (10 min expiry).
- `POST /api/auth/signup/verify-otp`
  - body: `{ email, code }`
  - action: Verifies OTP, marks user `isVerified=true`, consumes OTP.

To connect the frontend, replace mock calls in your signup/OTP UI with these examples using `axios`:

```javascript
import axios from 'axios';

// Send OTP
await axios.post('http://localhost:5000/api/auth/signup/request-otp', {
  email,
  name,
  password
});

// Verify OTP
await axios.post('http://localhost:5000/api/auth/signup/verify-otp', {
  email,
  code
});
```

If CRA proxy is configured, you can use relative paths `/api/auth/...`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for assessment purposes.

## Contact

For questions or support, please contact the development team.
