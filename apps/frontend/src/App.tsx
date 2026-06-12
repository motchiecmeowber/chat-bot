import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ChatPage } from './pages/chatbot/ChatPage'
import { LoginPage } from './pages/auth/login/LoginPage'
import { RegisterPage } from './pages/auth/register/RegisterPage'
import { AuthLayout } from './pages/auth/AuthLayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ChatPage />} />

        <Route element={<AuthLayout />}>
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
        </Route>

        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App