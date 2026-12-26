# CloudVault API

A small Express API for managing notes and links. The sample items are stored in memory, so changes do not persist after the server restarts.

## Requirements

- Node.js and npm

## Setup

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The server listens on port `3000`.

## Item format

Requests that create or update an item should use JSON and set the `Content-Type` header to `application/json`.

```json
{
  "title": "Express Routing Basics",
  "type": "link",
  "content": "https://expressjs.com"
}
```

`title` is required and must be fewer than 100 characters. `type` must be `note` or `link`. For a link, `content` must start with `http`.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns a message confirming the API is running. |
| `GET` | `/api/items` | Returns all items. |
| `GET` | `/api/items?type=note` | Returns items matching `note` or `link`. |
| `GET` | `/api/items/:id` | Returns one item by numeric ID; returns `404` if it is not found. |
| `POST` | `/api/items` | Creates an item; returns `201` and the created item. Invalid input returns `400`. |
| `PUT` | `/api/items/:id` | Replaces an item's title, type, and content. Uses the same validation as `POST`; returns `404` if the ID is unknown. |
| `DELETE` | `/api/items/:id` | Deletes an item by ID; returns `404` if the ID is unknown. |
| `GET` | `/api/stats` | Returns total item count and counts of notes and links. |

## CRUD examples

### Create an item

```http
POST /api/items
Content-Type: application/json
```

```json
{
  "title": "Grocery List",
  "type": "note",
  "content": "Garri, groundnuts, milk, and sugar"
}
```

A successful response uses status `201` and includes the new item in `data`.

### Read items

```http
GET /api/items
GET /api/items?type=link
GET /api/items/1
```

### Update an item

```http
PUT /api/items/1
Content-Type: application/json
```

```json
{
  "title": "Updated title",
  "type": "note",
  "content": "Updated content"
}
```

### Delete an item

```http
DELETE /api/items/1
```

## Run the request collection

Import [`postman/CloudVault.postman_collection.json`](postman/CloudVault.postman_collection.json) into Postman, start the server, and run the collection in order. The create request saves its new item ID for the delete request.
