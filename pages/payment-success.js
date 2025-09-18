import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function PaymentSuccess() {
  const router = useRouter()
  const { order_id } = router.query
  const [orderStatus, setOrderStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (order_id) {
      checkPaymentStatus()
    }
  }, [order_id])

  const checkPaymentStatus = async () => {
    try {
      const response = await axios.get(`/api/payment-status?orderId=${order_id}`)
      setOrderStatus(response.data)
    } catch (error) {
      console.error('Error checking payment status:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Payment Successful - Welcome to EvoloriaDaily!</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      
      <div 
        className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div 
                className="card text-center p-5 shadow-lg"
                style={{
                  background: 'var(--card-bg)',
                  border: '2px solid rgba(255,255,255,0.1)',
                  borderRadius: '1rem'
                }}
              >
                {loading ? (
                  <div className="text-center">
                    <div className="spinner-border text-warning mb-3" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="text-white">Verifying your payment...</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-4">
                      <div 
                        className="rounded-circle bg-success d-inline-flex align-items-center justify-content-center"
                        style={{ width: '80px', height: '80px' }}
                      >
                        <span className="text-white fs-1">✓</span>
                      </div>
                    </div>
                    
                    <h1 className="text-white mb-3">
                      🎉 Payment Successful!
                    </h1>
                    
                    <p className="fs-5 text-white mb-4">
                      Welcome to <strong>EvoloriaDaily</strong>!
                    </p>
                    
                    <p className="text-muted mb-4">
                      Your lifetime access has been activated. You now have unlimited access to all current and future digital products.
                    </p>
                    
                    {order_id && (
                      <div 
                        className="alert alert-dark mb-4" 
                        style={{
                          background: 'rgba(255,255,255,0.1)',
                          border: '1px solid rgba(255,255,255,0.2)'
                        }}
                      >
                        <small className="text-white">
                          Order ID: <strong>{order_id}</strong>
                        </small>
                      </div>
                    )}
                    
                    <div className="d-grid gap-2">
                      <Link href="/dashboard" className="btn btn-warning btn-lg fw-bold">
                        🚀 Access Your Dashboard
                      </Link>
                      
                      <Link href="/" className="btn btn-outline-light">
                        Back to Home
                      </Link>
                    </div>
                    
                    <hr className="my-4" style={{borderColor: 'rgba(255,255,255,0.1)'}} />
                    
                    <div className="text-start">
                      <h5 className="text-white mb-3">✨ What's Next?</h5>
                      <ul className="list-unstyled text-muted">
                        <li className="mb-2">
                          ✓ Check your email for login credentials
                        </li>
                        <li className="mb-2">
                          ✓ Explore 1000+ digital products in your dashboard
                        </li>
                        <li className="mb-2">
                          ✓ Join our community to vote on next week's products
                        </li>
                        <li className="mb-2">
                          ✓ Download anything you need - it's all yours!
                        </li>
                      </ul>
                    </div>
                    
                    <div 
                      className="mt-4 p-3 rounded" 
                      style={{
                        background: 'rgba(255,193,7,0.1)',
                        border: '1px solid rgba(255,193,7,0.3)'
                      }}
                    >
                      <small className="text-warning">
                        💡 <strong>Pro Tip:</strong> Check out the "New This Week" section first!
                      </small>
                    </div>
                  </>
                )}
              </div>
              
              {!loading && (
                <div className="text-center mt-4">
                  <small className="text-white-50">
                    Need help? Contact support@evoloriadaily.com
                  </small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
