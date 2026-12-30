import { Alert } from '@mui/material'

const Notification = ({ message, type }) => {
  if (message === null) {
    return null
  }

  return (
    <Alert
      className={`notification ${type}`}
      severity={type === 'error' ? 'error' : 'success'}
      sx={{ marginTop: 2, marginBottom: 2 }}
    >
      {message}
    </Alert>
  )
}

export default Notification
