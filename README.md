# CloudVault API

A small Express API that serves a sample collection of notes and links. The current data is stored in memory, so changes do not persist after the server restarts.

## Requirements

- Node.js and npm

## Setup

Install the project dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The server listens on port `3000`.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns a message confirming the API is running. |
| `GET` | `/api/items` | Returns all items. |
| `GET` | `/api/items?type=note` | Returns items matching the supplied type, such as `note` or `link`. |
| `GET` | `/api/items/:id` | Returns the item with the specified numeric ID, or a 404 response if it does not exist. |
| `GET` | `/api/stats` | Returns the total item count and counts of notes and links. |

## Example responses

`GET /api/items?type=note`

```json
[
  {
    "id": 2,
    "title": "Grocery List",
    "type": "note",
    "content": "Garri, groundnuts, milk, and sugar"
  }
]
```

`GET /api/items/1`

```json
{
  "id": 1,
  "title": "Express Routing Basics",
  "type": "link",
  "content": "https://expressjs.com"
}
```
