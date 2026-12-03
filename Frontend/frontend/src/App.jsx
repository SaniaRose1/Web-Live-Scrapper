import Authentication from './Components/Authentication.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import Scrapping from './Components/Scrapping.jsx'
import History from './Components/History.jsx'
import   "./App.css"
function App() {


  return (
    <Routes>
      <Route path='/' element={<Authentication/>}/>
      <Route path='/scraping' element={<Scrapping/>}/>
      <Route path='/history' element={<History/>}/>
      <Route path="" element={<Navigate to="/" />}/>

    </Routes>
    
   
  
  )

}

export default App;
