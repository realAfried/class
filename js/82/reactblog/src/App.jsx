import './App.css'
import Footer from './Footer'
import Header from './Header'
import UserBlog from './UserBlog'
import UserCard from './UserCard'
import { BrowserRouter, Routes, Route } from 'react-router'
function App() {
  return <>

    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<UserCard />} />
        <Route path="/users/:id" element={<UserBlog />} />
      </Routes>
    </BrowserRouter>
    <Footer />
  </>
}

export default App
