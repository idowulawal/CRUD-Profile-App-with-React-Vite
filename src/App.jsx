import './App.css'
import { Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Error404Page from './pages/Error404Page'

import { ToastContainer } from 'react-toastify'
import CreateStudentPage from './Pages/CreateStudentPage'
import StudentPage from './Pages/StudentPage'


function App() {
 

  return (
   
    <Routes>
      <Route path='/' element={<Homepage/>} />
      <Route path="/students/:studentId" element={<StudentPage />} />
      <Route path="/create-student" element={<CreateStudentPage/>}/>
      <Route path="*" element={<Error404Page/>}/>
    </Routes>
  )
}

export default App