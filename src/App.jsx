import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Pages/Header/header'
import NoMatch from './Pages/noMatch/NoMatch'
import MainPage from './Pages/mainpage/MainPage'
import PostUser from './Pages/employee/PostUser'
import UpdateUser from './Pages/employee/UpdateUser'


function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<MainPage/>} />
        <Route path='/employee' element={<PostUser/>}/>
        <Route path='/employee/:id' element={<UpdateUser/>}/>
        <Route path='*' element={<NoMatch/>} />
      </Routes>
    </>
  )
}

export default App
