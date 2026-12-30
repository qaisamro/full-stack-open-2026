import {
  Card, CardContent, CardActions, Typography, Button, Link as MuiLink
} from '@mui/material'

const Blog = ({ blog, handleLike, handleRemove, user }) => {
  if (!blog) {
    return null
  }

  const showRemoveButton = user && blog.user && blog.user.username === user.username

  return (
    <Card className="blog" sx={{ maxWidth: 640, marginTop: 2, backgroundColor: '#fafafa' }}>
      <CardContent>
        <Typography variant="h5" component="h2">
          {blog.title} {blog.author}
        </Typography>
        <Typography sx={{ marginTop: 1 }}>
          <MuiLink href={blog.url}>{blog.url}</MuiLink>
        </Typography>
        <Typography sx={{ marginTop: 1 }}>
          {`likes ${blog.likes}`}
        </Typography>
        <Typography sx={{ marginTop: 1 }} color="text.secondary">
          added by {blog.user ? blog.user.name : ''}
        </Typography>
      </CardContent>
      {user && (
        <CardActions>
          <Button variant="contained" size="small" onClick={() => handleLike(blog)}>
            like
          </Button>
          {showRemoveButton && (
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => handleRemove(blog)}
            >
              remove
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  )
}

export default Blog
