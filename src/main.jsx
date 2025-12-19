import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import Test from './component/test.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './component/navbar.jsx'
import CustomCarousel from './component/coursels.jsx'
import { CustomSpinner } from './component/customspinner.jsx';
import DisplayProducts from './component/fetchProducts.jsx'
import Counter from './component/counterApp.jsx';
// let content=false

createRoot(document.getElementById('root')).render(
  <>
  {/* {false && "content displayed"} */}
    <CustomNavbar/>
    <CustomCarousel/>
    <Counter/>
    {/* <CustomSpinner/> */}
    {/* <DisplayProducts/> */}
    {/* {/* {false?<DisplayProducts/>:<CustomSpinner/>}  */}
  </>
)
