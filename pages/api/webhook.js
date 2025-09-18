// pages/api/webhook.js
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Verify webhook signature
    const signature = req.headers['x-webhook-signature'];
    const timestamp = req.headers['x-webhook-timestamp'];
    const rawBody = JSON.stringify(req.body);
    
    const signatureString = timestamp + rawBody;
    const generatedSignature = crypto
      .createHmac('sha256', process.env.CASHFREE_SECRET_KEY)
      .update(signatureString)
      .digest('base64');

    if (signature !== generatedSignature) {
      return res.status(401).json({ message: 'Invalid signature' });
    }

    // Process the webhook event
    const { type, data } = req.body;

    switch (type) {
      case 'PAYMENT_SUCCESS':
        // Handle successful payment
        console.log('Payment successful:', data);
        // TODO: Update your database, send confirmation email, etc.
        break;
      
      case 'PAYMENT_FAILED':
        // Handle failed payment
        console.log('Payment failed:', data);
        // TODO: Log the failure, notify the user
        break;
      
      case 'PAYMENT_PENDING':
        // Handle pending payment
        console.log('Payment pending:', data);
        break;
      
      default:
        console.log('Unhandled webhook event:', type);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ message: 'Webhook processing failed' });
  }
}
