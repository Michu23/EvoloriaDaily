# Cashfree Payment Integration for EvoloriaDaily

## Setup Instructions

### 1. Install Dependencies
Run the following command to install required packages:
```bash
npm install
# or
yarn install
```

### 2. Environment Variables
The `.env.local` file has been created with your Cashfree credentials:
- `NEXT_PUBLIC_CASHFREE_APP_ID`: Your Cashfree App ID (visible to frontend)
- `CASHFREE_SECRET_KEY`: Your Secret Key (backend only - keep secure!)
- `NEXT_PUBLIC_CASHFREE_ENV`: Set to "sandbox" for testing, "production" for live

### 3. Currency & International Support
- **Default Currency**: USD (US Dollars) - targeting US clients
- **Phone Numbers**: Supports international country codes
- **Countries Supported**: 20+ countries with selectable country codes

### 4. Test Credentials
For sandbox testing, use these test cards:
- **Card Number**: 4111 1111 1111 1111
- **CVV**: 123
- **Expiry**: Any future date
- **Name**: Test User
- **Phone**: Any valid format with country code

### 4. Payment Flow

1. User clicks "Get Instant Access" button
2. Payment modal opens with user detail form
3. User fills in details and clicks "Proceed to Payment"
4. Cashfree checkout opens (modal or redirect)
5. User completes payment
6. On success, redirected to `/payment-success` page
7. Webhook confirms payment status

### 5. API Endpoints

- **POST `/api/create-order`**: Creates a new payment order
- **GET `/api/payment-status?orderId={id}`**: Checks payment status
- **POST `/api/webhook`**: Handles Cashfree webhooks

### 6. Components

- **PaymentModal**: Main modal container for payment flow
- **PaymentForm**: Collects user details before payment
- **PaymentCheckout**: Handles Cashfree SDK integration
- **CTAButton**: Updated to trigger payment modal when `isPaymentButton={true}`

### 7. Testing the Integration

1. Start your development server:
```bash
npm run dev
```

2. Click any "Get Instant Access" button
3. Fill in test details:
   - Name: Test User
   - Email: test@example.com
   - Phone: 9999999999

4. Use test card details mentioned above
5. Complete the payment flow

### 8. Production Checklist

Before going live:
- [ ] Change `NEXT_PUBLIC_CASHFREE_ENV` to "production"
- [ ] Update API keys to production keys
- [ ] Set up production webhook URL in Cashfree dashboard
- [ ] Test with real payment methods
- [ ] Set up email notifications for successful payments
- [ ] Implement user account creation/activation logic
- [ ] Add proper error handling and logging
- [ ] Set up payment failure recovery flow

### 9. Webhook Configuration

In Cashfree Dashboard:
1. Go to Webhooks section
2. Add webhook URL: `https://yourdomain.com/api/webhook`
3. Select events:
   - Payment Success
   - Payment Failed
   - Payment Pending
   - Order Paid

### 10. Security Notes

- Never expose `CASHFREE_SECRET_KEY` to frontend
- Always verify webhook signatures
- Use HTTPS in production
- Implement rate limiting on API endpoints
- Log all payment transactions

## Support

For Cashfree integration issues:
- Documentation: https://docs.cashfree.com/
- Support: techsupport@cashfree.com

For application issues:
- Contact: support@evoloriadaily.com
