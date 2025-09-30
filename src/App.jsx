import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Components/Home'
import Layout from './Components/Layout'
import Notfound from './Components/Notfound'
import Feature from './Components/Feature'
import Openclub from './Components/Openclub'
import Contact from './Components/Contact'
import Products from './Components/Products'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='/home' index element={<Home/>}/>
          <Route path='/contact' element={<Contact/>} />
          <Route path='/feature' element={<Feature/>} />
          <Route path='/openclub' element={<Openclub/>} />
          <Route path='/products' element={<Products/>} />
          <Route path='*' element={<Notfound/>} />
        </Route>  
      </Routes>
    </BrowserRouter>
  )
}

export default App