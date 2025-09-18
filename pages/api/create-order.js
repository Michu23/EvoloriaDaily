// pages/api/create-order.js
import axios from 'axios';
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { amount, customerPhone, customerEmail, customerName, countryCode } = req.body;

    // Generate unique order ID
    const orderId = `evoloria_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    // Format phone with country code
    const formattedPhone = `${countryCode || '+1'}${customerPhone}`.replace(/\s/g, '');

    const orderData = {
      order_amount: amount || 49.00,
      order_currency: "USD", // Changed to USD for US clients
      order_id: orderId,
      customer_details: {
        customer_id: `customer_${Date.now()}`,
        customer_phone: formattedPhone,
        customer_email: customerEmail || "customer@evoloria.com",
        customer_name: customerName || "Customer"
      },
      order_meta: {
        return_url: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/payment-success?order_id={order_id}`,
        notify_url: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/webhook`
      }
    };

    // Create order using Cashfree API
    const cashfreeUrl = process.env.NEXT_PUBLIC_CASHFREE_ENV === 'production' 
      ? 'https://api.cashfree.com/pg/orders'
      : 'https://sandbox.cashfree.com/pg/orders';

    const response = await axios.post(cashfreeUrl, orderData, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-version': '2023-08-01',
        'x-client-id': process.env.NEXT_PUBLIC_CASHFREE_APP_ID,
        'x-client-secret': process.env.CASHFREE_SECRET_KEY
      }
    });
    
    res.status(200).json({
      success: true,
      orderId: orderId,
      paymentSessionId: response.data.payment_session_id,
      orderData: response.data
    });
  } catch (error) {
    console.error('Error creating order:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create order',
      error: error.response?.data?.message || error.message 
    });
  }
}
