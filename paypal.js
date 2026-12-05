// PayPal REST API (Orders v2) — https://developer.paypal.com/api/rest/
//
// Flow used here:
//   1. getAccessToken()      — OAuth2 client-credentials grant.
//   2. createOrder()         — creates an order, returns an "approve" link
//                              to redirect the student to.
//   3. captureOrder()        — called when the student returns from PayPal;
//                              actually takes the money and confirms status.
//
// Sandbox vs live is controlled entirely by PAYPAL_MODE in .env.

const fetch = require('node-fetch');

function baseUrl() {
  return process.env.PAYPAL_MODE === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
}

async function getAccessToken() {
  const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString('base64');
  const res = await fetch(`${baseUrl()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description || 'Could not authenticate with PayPal.');
  return data.access_token;
}

// amount: a number like 25 or 25.5. currency: ISO code like 'USD'.
// returnUrl / cancelUrl: where PayPal sends the student back to.
// customId: our own reference (the enrollment id) so we can match it up later.
async function createOrder({ amount, currency, returnUrl, cancelUrl, customId, description }) {
  const token = await getAccessToken();
  const res = await fetch(`${baseUrl()}/v2/checkout/orders`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [{
        custom_id: customId,
        description: description || 'Course enrollment',
        amount: { currency_code: currency, value: Number(amount).toFixed(2) }
      }],
      application_context: {
        return_url: returnUrl,
        cancel_url: cancelUrl,
        user_action: 'PAY_NOW',
        shipping_preference: 'NO_SHIPPING'
      }
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'PayPal could not create the order.');
  const approveLink = (data.links || []).find(l => l.rel === 'approve');
  if (!approveLink) throw new Error('PayPal did not return an approval link.');
  return { orderId: data.id, approvalUrl: approveLink.href };
}

// Called once the student has approved the payment on PayPal's site and
// been redirected back. This is the step that actually takes the money.
async function captureOrder(orderId) {
  const token = await getAccessToken();
  const res = await fetch(`${baseUrl()}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'PayPal could not capture the payment.');
  return data; // data.status === 'COMPLETED' on success
}

module.exports = { createOrder, captureOrder };
