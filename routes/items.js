const router = require('express').Router();

const items = [
  { id: 1, title: 'Express Routing Basics', type: 'link', content: 'https://expressjs.com' },
  { id: 2, title: 'Grocery List', type: 'note', content: 'Garri, groundnuts, milk, and sugar' },
  { id: 3, title: 'Node.js Docs', type: 'link', content: 'https://nodejs.org' },
  { id: 4, title: 'Project Ideas', type: 'note', content: 'Build a personal finance tracker and a weather CLI' },
  { id: 5, title: 'MDN Web Docs', type: 'link', content: 'https://mozilla.org' }
];

const validateItem = (body) => {

  const { title, type, content } = body;

  if (typeof title !== 'string' || title.trim().length === 0) {
    return 'Title is required';
  }
  if (title.length >= 100) {
    return 'Title must be under 100 characters';
  }
  if (type !== 'note' && type !== 'link') {
    return 'Type must be either note or link';
  }
  if (!content || typeof content !== "string" || content.trim().length === 0) {
  return "Content is required";
  }
  if (type === "link" && !content.trim().startsWith("http")) {
    return "This content must be a valid http link";
  }

  return null;
};

router.get('/', (req, res) => {
  res.json({ 
    message: 'CloudVault API is running' 
  });
});

router.get('/api/items', (req, res) => {
  const { type } = req.query;
    if (type) {
    return res.json(items.filter((item) => item.type === type));
  }
  res.status(200).json({
    message: `All ${items.length} items retrieved`,
    data: items
  });
});

router.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((el) => el.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  return res.status(200).json(item);
});

router.get('/api/stats', (req, res) => {
  res.status(200).json({
    message: `A total of ${items.length} items successfully retrieved`,
    notes: items.filter((item) => item.type === 'note').length,
    links: items.filter((item) => item.type === 'link').length
  });
});

router.post('/api/items', (req, res) => {
  const validationError = validateItem(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const newItem = {
    id: items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1,
    title: req.body.title,
    type: req.body.type,
    content: req.body.content
  };

  items.push(newItem);
  return res.status(201).json({ 
    message: 'New item created successfully', 
    data: newItem 
    });
});

router.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return res.status(404).json({ 
        message: 'Item not found' 
    });
  }

  const validationError = validateItem(req.body);
  if (validationError) {
    return res.status(400).json({ 
        message: validationError 
    });
  }

  item.title = req.body.title;
  item.type = req.body.type;
  item.content = req.body.content;
  return res.status(200).json({ 
    message: 'Item updated successfully', 
    data: item 
    });
});

router.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return res.status(404).json({ 
        message: 'Item not found' 
    });
  }

  const [deletedItem] = items.splice(index, 1);
  return res.status(200).json({ 
    message: 'Item deleted successfully', 
    data: deletedItem 
    });
});

module.exports = router;
