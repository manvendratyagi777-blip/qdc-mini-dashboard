## 1.

In the current implementation, `OrdersService` stores orders in a module-level `const ORDERS` array, which means all data lives in process memory and resets on every server restart. For a production QDC system with thousands of orders and concurrent users, I would replace this with a proper database — PostgreSQL is a natural fit given the relational structure (orders have many garments). The service methods would become async, using an ORM like TypeORM or Prisma to query the database. I would also introduce a repository pattern to decouple the service from the underlying storage, making it easier to swap implementations or add caching. Pagination and indexed queries on fields like `status` and `createdAt` would be essential to avoid full-table scans as order volume grows.

## 2.

The current `GET /api/orders/:id` returns either an `Order` object or a plain `{ error: string }` object with a 200 status, which conflates success and failure at the HTTP level. Clients cannot reliably distinguish a found order from a not-found error without inspecting the response body. The correct approach is to use proper HTTP status codes: return a `404 Not Found` when the order doesn't exist, using NestJS's `NotFoundException`. For a real-world POS API I would also standardize the error envelope and add input validation with `class-validator`.

## 3.

The current `App.tsx` mixes data fetching, state management, and rendering in a single component. As the dashboard grows, I would extract data fetching into custom hooks (e.g. `useOrders()`) that encapsulate fetch logic, loading, and error state. UI components like `OrdersList` would remain purely presentational. I would also introduce a typed API client module so API URLs and response types are defined in one place rather than inline fetch calls scattered across components.

## 4.

The current `Order` type is missing several fields important to real laundry operations. There is no order-level `status` field, so you can't tell if an order is complete without iterating all garments. There is no `customerId` foreign key linking orders to persistent customer records. There is no pricing or billing information. Delivery workflows would need address and scheduling fields. Edge cases include garments being re-cleaned (status going backwards), orders with zero garments, and partial delivery. I would add an order-level derived status, a `customerId` reference, and timestamps for each status transition on garments.

## 5.

AI-generated code in this codebase carries specific risks. The `ORDERS` array uses `new Date().toISOString()` at module load time, so all orders share the same timestamp — a subtle bug. The `GET /api/orders/:id` returns `{ error: string }` with a 200 status instead of a proper 404, a common AI mistake when HTTP semantics are not specified in the prompt. There is also no input validation. Before shipping I would read every method critically, add unit tests for edge cases, run the app end-to-end checking network responses in devtools, and enable TypeScript strict mode to catch type gaps.

## 6.

With the current REST architecture, the simplest approach to near-real-time updates is client-side polling: the React frontend calls `GET /api/orders` every few seconds. This is easy but wasteful. A better approach is Server-Sent Events (SSE), which NestJS supports natively — the server pushes events to connected clients whenever a garment status changes. The tradeoff is that SSE is one-directional. For higher scale, WebSockets allow bidirectional communication and are better suited to a live operations board. The most important architectural change is adding a mutation endpoint (`PATCH /api/orders/:id/garments/:gid/status`) so the server is the single source of truth and can emit change events reliably.
