import express from 'express'
import cors from 'cors'


const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

let posts = [
    {id: 1, title: 'First Post', content: 'This is the content of the first post.'},
    {id: 2, title: 'Second Post', content: 'This is the content of the second post.'}
]

app.get('/', (req, res) => {
  res.json(posts)
})
app.get('/:id', (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === parseInt(id));
  res.json(post);
});
app.post('/', (req, res) => {
    const newPost = req.body
    posts.push(newPost)
    console.log(posts); // track posts
    res.json(newPost)
} )
app.put('/:id', (req, res) => {
    const { id } = req.params
    const updatedPost = req.body
    posts = posts.map(p => p.id === parseInt(id) ? updatedPost : p)
    res.json(updatedPost)
})  
app.delete('/:id', (req, res) => {
    const { id } = req.params
    posts = posts.filter(p => p.id !== parseInt(id))
    res.json({ message: 'Post deleted' })
})

app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})

export default app