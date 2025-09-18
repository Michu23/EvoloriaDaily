// pages/api/payment-status.js
import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { orderId } = req.query;

    if (!orderId) {
      return res.status(400).json({ message: 'Order ID is required' });
    }

    // Fetch order status from Cashfree API
    const cashfreeUrl = process.env.NEXT_PUBLIC_CASHFREE_ENV === 'production' 
      ? `https://api.cashfree.com/pg/orders/${orderId}`
      : `https://sandbox.cashfree.com/pg/orders/${orderId}`;

    const response = await axios.get(cashfreeUrl, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-version': '2023-08-01',
        'x-client-id': process.env.NEXT_PUBLIC_CASHFREE_APP_ID,
        'x-client-secret': process.env.CASHFREE_SECRET_KEY
      }
    });
    
    res.status(200).json({
      success: true,
      orderStatus: response.data.order_status,
      paymentStatus: response.data.payment_status,
      orderData: response.data
    });
  } catch (error) {
    console.error('Error fetching payment status:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch payment status',
      error: error.response?.data?.message || error.message 
    });
  }
}
