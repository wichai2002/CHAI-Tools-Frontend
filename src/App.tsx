import './App.css'
import { AppBar, Box, Button, Container, Stack, Toolbar, Typography } from '@mui/material'
import { BrowserRouter, Link as RouterLink, Route, Routes } from 'react-router-dom'
import { HomePage, LoginPage, ToolsPage } from './modules'

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            chai-tools-frontend
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button component={RouterLink} to="/" color="inherit">
              Home
            </Button>
            <Button component={RouterLink} to="/login" color="inherit">
              Login
            </Button>
            <Button component={RouterLink} to="/tools" color="inherit">
              Tools
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>
      <Box component="main">
        <Container maxWidth="sm">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/tools" element={<ToolsPage />} />
          </Routes>
        </Container>
      </Box>
    </BrowserRouter>
  )
}

export default App
