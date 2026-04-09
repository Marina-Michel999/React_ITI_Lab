import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import LogIn from './components/LogIn/LogIn'
import SignUp from './components/SignUp/SignUp'
import Home from './components/Home/Home'

function App() {
    let routes = createBrowserRouter([
    {
      path:"" , 
      element:<SignUp/> ,
    },
    {
      path:"/login" ,
      element:<LogIn/> ,
    },
    {
      path:"/home" ,
      element:<Home/> ,
    }
])

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
