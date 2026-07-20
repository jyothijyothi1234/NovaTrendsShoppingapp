import React from 'react'
import { ShoppingLogin } from './shoppinglogin'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ShoppingDashboard } from './shoppingdashboard'
import { ShoppingProducts } from './shoppingproducts'
import { ShoppingDetails } from './shoppingdetails'
import { ForgotPassword } from './forgotpassword'

export function ShoppingIndex() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShoppingLogin />} />
<Route   path="/forgotpassword"   element={<ForgotPassword  />}  />
          <Route path="dashboard" element={<ShoppingDashboard />}>

          <Route path="products/:terms" element={<ShoppingProducts />}>
   <Route path="details/:products" element={<ShoppingDetails />} />
</Route>

            <Route path="products" element={<ShoppingProducts />} >
            <Route path="details/:products" element={<ShoppingDetails />} />
            </Route>

            <Route path="produc/:categories" element={<ShoppingProducts />}>
              <Route path="details/:products" element={<ShoppingDetails />} />
            </Route>

            </Route>

         
        </Routes>
      </BrowserRouter>
    </div>
  )
}
