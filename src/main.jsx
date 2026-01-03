import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Box from './Box'
import Wrapper from './Wrapper'
import Header from './Header'
import Secondbody from './Secondbody'
import Thirdbody from './Thirdbody'
import Fourthbody from './Fourthbody'
import './Hey.css'
import Sup from './Sup'
import Newproj from './Newproj'
import Navchild from './Navchild'
import Purplebox from './Purplebox'
import Netflixaccordian from './Netflixaccordian'
import Apistuff from './Apistuff'
import Inputgetter from './Inputgetter'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Monday from './Monday'
import Tuesday from './Tuesday'
import Wrapcontext from './Wrapcontext'
import WrapHeader from './wrapHeader'
import Wednesday from './Wednesday'
import Thursday from './Thursday'
import Jumia from './Jumia'
// import Receivinjumia from './Receivinjumia'
import Navofjumia from './Navofjumia'
import Receiverjumia from './Receiverjumia'
import Hotel from './Hotel'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Header/>
    <Secondbody/>
    <Thirdbody/>
    <Fourthbody/> */}
    {/* <Sup/> */}
    {/* <Newproj/> */}
    
    
    
    
  

    {/* <Purplebox/> */}
    {/* <Netflixaccordian/> */}

    {/* <Apistuff/> */}

    {/* <Inputgetter/> */}

    {/* <login/> */}

    {/* <Jumia/> */}

    <Hotel/>
    


     {/* <BrowserRouter>
     <Inputgetter/>
     <Routes>
      <Route path='/' element={<Netflixaccordian/>}/>
      <Route path='/next' element={<Newproj/>}/>
     </Routes>
     </BrowserRouter> */}

     {/* <BrowserRouter>
<Routes>
<Route path='/login' element={<LoginPage/>}/>
<Route path='/dashboard' element={<Dashboard/>}/>
</Routes>
</BrowserRouter> */}


    {/* <BrowserRouter>
    <Routes>
      <Route path='/' element={<Monday/>}/>
      <Route path='/yeah' element={<Tuesday/>}/>
    </Routes>
    </BrowserRouter> */}

  {/* <Wrapcontext>
    <BrowserRouter>
    <WrapHeader/>
    <Routes>
      <Route path='/' element={<Wednesday/>}/>
      <Route path='/about' element={<Thursday/>}/>
    </Routes>
    </BrowserRouter>
  </Wrapcontext> */}

  {/* <BrowserRouter>
  <Navofjumia/>
  <Routes>
    <Route path='/' element={<Jumia/>}/>
    <Route path='/about' element={<Receiverjumia/>}/>
  </Routes>
  </BrowserRouter> */}


     


  
  </StrictMode>
)
