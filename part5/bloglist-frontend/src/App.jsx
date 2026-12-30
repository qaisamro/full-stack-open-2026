import { useState, useEffect } from 'react'
import {
  Routes, Route, Link, Navigate, useMatch, useNavigate
} from 'react-router-dom'
import {
  AppBar, Toolbar, Button, Container, Typography, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper
} from '@mui/material'
import Blog from './components/Blog'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [notification, setNotification] = useState({ message: null, type: 'success' })

  const navigate = useNavigate()

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification({ message: null, type: 'success' })
    }, 5000)
  }

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => {
      setBlogs(initialBlogs)
    })
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const loggedUser = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(returnedBlog))
      notify(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`)
      navigate('/')
    } catch {
      notify('creating a blog failed', 'error')
    }
  }

  const handleLike = async (blog) => {
    try {
      const updatedBlog = await blogService.update(blog.id, {
        ...blog,
        likes: blog.likes + 1
      })
      setBlogs(blogs.map((b) => (b.id === blog.id ? updatedBlog : b)))
    } catch {
      notify('liking a blog failed', 'error')
    }
  }

  const handleRemove = async (blog) => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      try {
        await blogService.remove(blog.id)
        setBlogs(blogs.filter((b) => b.id !== blog.id))
        notify(`blog ${blog.title} by ${blog.author} removed`)
        navigate('/')
      } catch {
        notify('removing a blog failed', 'error')
      }
    }
  }

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find((b) => b.id === match.params.id)
    : null

  const navButtonStyle = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={navButtonStyle}>
            blogs
          </Button>
          {user && (
            <Button color="inherit" component={Link} to="/create" sx={navButtonStyle}>
              create new blog
            </Button>
          )}
          {user
            ? (
              <>
                <Typography sx={{ flexGrow: 1, textAlign: 'right', marginRight: 2 }}>
                  {user.name} logged in
                </Typography>
                <Button color="inherit" onClick={handleLogout} sx={navButtonStyle}>
                  logout
                </Button>
              </>
            )
            : (
              <Button color="inherit" component={Link} to="/login" sx={navButtonStyle}>
                login
              </Button>
            )}
        </Toolbar>
      </AppBar>

      <Typography variant="h3" component="h1" sx={{ marginTop: 2, marginBottom: 2 }}>
        blog app
      </Typography>

      <Notification message={notification.message} type={notification.type} />

      <Routes>
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={blog}
              handleLike={handleLike}
              handleRemove={handleRemove}
              user={user}
            />
          }
        />
        <Route
          path="/create"
          element={user
            ? <BlogForm createBlog={addBlog} />
            : <Navigate replace to="/login" />}
        />
        <Route
          path="/login"
          element={user
            ? <Navigate replace to="/" />
            : (
              <div>
                <Typography variant="h5" component="h2">
                  log in to application
                </Typography>
                <LoginForm
                  username={username}
                  password={password}
                  handleUsernameChange={({ target }) => setUsername(target.value)}
                  handlePasswordChange={({ target }) => setPassword(target.value)}
                  handleSubmit={handleLogin}
                />
              </div>
            )}
        />
        <Route
          path="/"
          element={
            <div>
              <Typography variant="h5" component="h2">
                blogs
              </Typography>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>title</TableCell>
                      <TableCell>author</TableCell>
                      <TableCell>likes</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {sortedBlogs.map((blog) => (
                      <TableRow key={blog.id} className="blog">
                        <TableCell>
                          <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                        </TableCell>
                        <TableCell>{blog.author}</TableCell>
                        <TableCell>{blog.likes}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          }
        />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </Container>
  )
}

export default App
