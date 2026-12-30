# Riders & Assignment API Contract

## GET /api/riders
- Query: optional `?status=AVAILABLE|BUSY|OFFLINE`
- 200 OK: array of rider objects (`id`, `name`, `phone`, `status`, `last_assigned_at`)

## POST /api/riders
- Body: `{ "name": "string", "phone": "string" }`
- 201 Created: created rider object
- 400 Bad Request: missing/invalid fields
- 409 Conflict: duplicate `phone`

## PATCH /api/riders/:id/status
- Body: `{ "status": "AVAILABLE|BUSY|OFFLINE" }`
- 200 OK: updated rider object
- 400 Bad Request: invalid status or non-numeric `id`
- 404 Not Found: rider does not exist

## PATCH /api/deliveries/:id/assign
- Body: none required (uses Fair Rider Queue + DB transaction)
- 200 OK: `{ "delivery_id": 1, "status": "ASSIGNED", "rider": { "id": 1, "name": "...", "phone": "...", "status": "BUSY" } }`
- 404 Not Found: delivery does not exist
- 409 Conflict: delivery not `PENDING`, or no `AVAILABLE` rider in queue
