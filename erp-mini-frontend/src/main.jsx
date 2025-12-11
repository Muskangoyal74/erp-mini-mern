import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Home(){ return <div><h2>ERP Mini</h2><p>Welcome to ERP Mini frontend</p><Link to='/products'>Products</Link></div> }
function Products(){ return <div><h3>Products</h3><p>List will come from API.</p></div> }
export default function App(){ return (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/products' element={<Products/>} />
    </Routes>
  </BrowserRouter>
) }

const root = createRoot(document.getElementById('root'));
root.render(<App/>);
