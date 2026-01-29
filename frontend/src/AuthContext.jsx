import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // Fetch user details
      axios.get('http://127.0.0.1:8000/api/auth/user/')
        .then(response => setUser(response.data))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const response = await axios.post('http://127.0.0.1:8000/api/auth/jwt/create/', { email, password })
    const { access, refresh } = response.data
    localStorage.setItem('token', access)
    localStorage.setItem('refresh', refresh)
    axios.defaults.headers.common['Authorization'] = `Bearer ${access}`
    // Fetch user
    const userResponse = await axios.get('http://127.0.0.1:8000/api/auth/user/')
    setUser(userResponse.data)
    return userResponse.data
  }

  const register = async (email, password, firstName, lastName) => {
    try {
      await axios.post('http://127.0.0.1:8000/api/auth/register/', {
        email, password, first_name: firstName, last_name: lastName
      })
      // Auto login after register
      return await login(email, password)
    } catch (error) {
      throw error.response?.data || error
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}