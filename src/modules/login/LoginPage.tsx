import { Button, Stack, TextField, Typography } from '@mui/material'

function LoginPage() {
  return (
    <Stack spacing={2.5} py={6}>
      <Typography variant="h4" component="h1">
        Login
      </Typography>
      <Typography color="text.secondary">
        Sample login module with placeholder fields.
      </Typography>
      <Stack component="form" spacing={2}>
        <TextField label="Email" type="email" placeholder="you@example.com" fullWidth />
        <TextField label="Password" type="password" fullWidth />
        <Button type="submit" variant="contained">
          Sign in
        </Button>
      </Stack>
    </Stack>
  )
}

export default LoginPage
