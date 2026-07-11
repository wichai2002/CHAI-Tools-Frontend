import { Stack, Typography } from '@mui/material'

function HomePage() {
  return (
    <Stack spacing={2} py={6}>
      <Typography variant="h4" component="h1">
        Welcome
      </Typography>
      <Typography color="text.secondary">
        This is the starter home page. Use the navigation to open the login sample or
        the tools route.
      </Typography>
    </Stack>
  )
}

export default HomePage
