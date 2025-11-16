# Authentication Flow Implementation

## Overview
This implementation provides a secure OTP-based authentication system for the Taxi app using JWT tokens stored in AsyncStorage (React Native equivalent of HTTP-only cookies).

## Key Components

### 1. API Configuration (`store/api.ts`)
- **Base URL**: `http://localhost:3000`
- **Token Management**: Automatically extracts JWT from Set-Cookie headers and stores in AsyncStorage
- **Authorization**: Adds Bearer token to all authenticated requests
- **Endpoints**:
  - `POST /auth/send-otp` - Send OTP to phone number
  - `POST /auth/verify-otp` - Verify OTP and receive JWT token
  - `POST /auth/logout` - Logout and clear server session

### 2. Token Storage (`utils/tokenStorage.ts`)
- Uses AsyncStorage for secure token persistence
- Methods: `setToken()`, `getToken()`, `removeToken()`

### 3. Auth Slice (`store/authSlice.ts`)
- Manages authentication state
- Actions: `setPhoneNumber`, `login`, `logout`, `updateProfile`
- Async thunk: `logoutUser` for token cleanup

### 4. Auth Screen (`app/auth.tsx`)
- Two-step process: Phone → OTP
- Uses RTK Query mutations
- Loading states and error handling
- Toast notifications for user feedback

### 5. Auth Check Hook (`hooks/useAuthCheck.ts`)
- Restores authentication state on app startup
- Checks for existing token in AsyncStorage

## Authentication Flow

### Send OTP
```typescript
// Request
POST /auth/send-otp
{
  "phone": "+919328546083"
}

// Response
{
  "success": true,
  "message": "OTP sent successfully to +919328546083"
}
```

### Verify OTP
```typescript
// Request
POST /auth/verify-otp
{
  "phone": "+919328546083",
  "otp": "123456"
}

// Response
{
  "success": true,
  "message": "Authentication successful"
}
// Headers: Set-Cookie: token=<JWT_TOKEN>; HttpOnly; Secure; SameSite=Strict
```

### Authenticated Requests
All subsequent API calls automatically include:
```
Authorization: Bearer <JWT_TOKEN>
```

## Usage Examples

### Login Flow
```typescript
// 1. Send OTP
const [sendOtp] = useSendOtpMutation();
await sendOtp({ phone: "+919328546083" });

// 2. Verify OTP
const [verifyOtp] = useVerifyOtpMutation();
await verifyOtp({ phone: "+919328546083", otp: "123456" });
// Token automatically stored and user logged in
```

### Logout
```typescript
const [logoutApi] = useLogoutMutation();
const dispatch = useDispatch();

await logoutApi();
dispatch(logoutUser()); // Clears local state and token
```

### Making Authenticated Requests
```typescript
// Token automatically included in all API calls
const { data } = useGetBookingsQuery();
```

## Security Features
- JWT tokens stored securely in AsyncStorage
- Automatic token inclusion in API requests
- Server-side session management
- Token cleanup on logout
- Error handling for expired/invalid tokens

## Files Modified/Created
- `store/api.ts` - Updated with auth endpoints and token handling
- `store/authSlice.ts` - Simplified for cookie-based auth
- `app/auth.tsx` - Updated to use RTK Query mutations
- `utils/tokenStorage.ts` - New token storage utility
- `hooks/useAuthCheck.ts` - New auth restoration hook
- `app/_layout.tsx` - Added auth check on startup
- `app/(tabs)/profile.tsx` - Updated logout functionality