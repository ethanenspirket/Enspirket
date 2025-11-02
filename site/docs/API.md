# API Reference

## POST /api/checkout
- Purpose: Create Order and Stripe Checkout Session
- Request (JSON):
```json
{
  "items": [{"id":"main1","name":"Pizza","price":1499,"quantity":1,"image":"/images/margherita.svg"}],
  "currency": "usd",
  "customer": {"name":"Jane","email":"jane@example.com"}
}
```
- Response (200): `{ "url": "https://checkout.stripe.com/..." }`
- Errors: 400 invalid payload, 500 server error

## POST /api/stripe/webhook
- Purpose: Verify events and update orders
- Events: `checkout.session.completed`
- Security: Signed with `STRIPE_WEBHOOK_SECRET`
- Response: 200 on success, 400 on signature error

## GET /api/orders/:id
- Purpose: Retrieve an order with items
- Response (200):
```json
{
  "id":"...","createdAt":"...","status":"PENDING","paymentStatus":"PAID",
  "currency":"usd","subtotal":2398,"tax":0,"total":2398,
  "customer":{"name":"Test User","email":"test@example.com"},
  "items":[{"id":"...","name":"Garlic Bread","unitPrice":599,"quantity":2,"imageUrl":"/images/garlic-bread.svg"}]
}
```
- Errors: 404 not found, 400 invalid id

## POST /api/admin/login
- Purpose: Admin login and session cookie
- Request (JSON): `{ "name": "manager", "key": "...", "csrf": "..." }`
- Response: `{ "success": true, "redirect": "/admin" }`
- Errors: 400 invalid request, 401 invalid credentials, 403 invalid CSRF

## POST /api/admin/logout
- Purpose: Clear admin session and redirect to login

## POST /api/admin/status
- Purpose: Update order status (auth required)
- Request (JSON or form): `{ "orderId": "...", "newStatus": "PREPARING" }`
- Response: `{ "success": true, "id": "...", "status": "PREPARING" }` (JSON)
- Errors: 401 unauthorized, 400 invalid status, 404 order not found


