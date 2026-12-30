import { useState } from 'react'
import { TextField, Button, Typography, Box } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({
      title,
      author,
      url
    })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Box component="form" onSubmit={addBlog} sx={{ maxWidth: 480 }}>
      <Typography variant="h5" component="h2">
        create new
      </Typography>
      <TextField
        id="title"
        label="title"
        type="text"
        value={title}
        name="Title"
        placeholder="title"
        fullWidth
        margin="normal"
        onChange={({ target }) => setTitle(target.value)}
      />
      <TextField
        id="author"
        label="author"
        type="text"
        value={author}
        name="Author"
        placeholder="author"
        fullWidth
        margin="normal"
        onChange={({ target }) => setAuthor(target.value)}
      />
      <TextField
        id="url"
        label="url"
        type="text"
        value={url}
        name="Url"
        placeholder="url"
        fullWidth
        margin="normal"
        onChange={({ target }) => setUrl(target.value)}
      />
      <Button type="submit" variant="contained" sx={{ marginTop: 1 }}>
        create
      </Button>
    </Box>
  )
}

export default BlogForm
