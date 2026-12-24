const express = require('express')
const port = 3000

const app = express();

app.use(express.json())

const items = [
  { id: 1, title: 'Express Routing Basics', type: 'link', content: 'https://expressjs.com' },
  { id: 2, title: 'Grocery List', type: 'note', content: 'Garri, groundnuts, milk, and sugar' },
  { id: 3, title: 'Node.js Docs', type: 'link', content: 'https://nodejs.org' },
  { id: 4, title: 'Project Ideas', type: 'note', content: 'Build a personal finance tracker and a weather CLI' },
  { id: 5, title: 'MDN Web Docs', type: 'link', content: 'https://mozilla.org' }
];

app.get('/', (req, res) => {
  res.json({ message: 'CloudVault API is running' });
});

app.get('/api/items',(req, res)=>{
    const {type} = req.query
    if (type) {
        const filterItems = items.filter(
            (item) => item.type === type
        );
        return res.json(filterItems)
    }
    res.status(200).json({
        message : ` All ${items.length} items retrieved`,
            data: items});
})

app.get('/api/items/:id', (req, res) =>{
    const id = Number(req.params.id);
    const item = items.find((i) => i.id === id)

    if (!item) {
        return res.status(404).json({
            message: 'Item not found'
        })
    }
    res.json(item);
});

app.get('/api/stats', (req, res) => {
    
    const countNote = items.filter((item) => item.type === 'note').length;
    const countLink = items.filter((item) => item.type === 'link').length;
     
    
    res.json({
        message: ` A total of ${items.length} items successfully retrieved`,
        notes: countNote,
        links: countLink
    })
})


app.listen(port, ()=>{
    console.log(`Server is running on PORT:${port}`);
    
})