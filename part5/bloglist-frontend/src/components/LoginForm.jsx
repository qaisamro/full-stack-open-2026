import { TextField, Button, Box } from '@mui/material'

const LoginForm = ({
  handleSubmit,
  handleUsernameChange,
  handlePasswordChange,
  username,
  password
}) => {
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 480 }}>
      <TextField
        id="username"
        label="username"
        type="text"
        value={username}
        name="Username"
        autoComplete="username"
        fullWidth
        margin="normal"
        onChange={handleUsernameChange}
      />
      <TextField
        id="password"
        label="password"
        type="password"
        value={password}
        name="Password"
        autoComplete="current-password"
        fullWidth
        margin="normal"
        onChange={handlePasswordChange}
      />
      <Button type="submit" variant="contained" sx={{ marginTop: 1 }}>
        login
      </Button>
    </Box>
  )
}

export default LoginForm
