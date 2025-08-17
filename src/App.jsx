import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './Paages/Homepage/Homepage'
import NonAuthNavbar from './Components/NonAuthNavbar/NonAuthNavbar'


function App() {

  return (
    <div className='container'>
      <BrowserRouter>
        <NonAuthNavbar/>
        <Routes>
          <Route path='/' element={<Homepage/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
