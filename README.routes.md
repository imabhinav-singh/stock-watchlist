# Client-side routes

The app uses React Router v6 with these routes:

- `/watchlists` — watchlists (default route)
- `/market` — live market
- `/holdings` — holdings portfolio
- `/orders` — order history
- `/alerts` — price alerts
- `/order-confirmation` — confirmation for the most recently submitted order (navigation state)

Navigation uses `NavLink`, and order submission navigates to the confirmation route. If the confirmation URL is opened directly or refreshed without navigation state, the page provides a link back to order history.

Install the added dependency with `npm install`.
