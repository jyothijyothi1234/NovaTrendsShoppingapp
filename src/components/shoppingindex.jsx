import React, { Suspense, lazy } from 'react'
import { ShoppingLogin } from './shoppinglogin'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ShoppingDashboard } from './shoppingdashboard'
import { ForgotPassword } from './forgotpassword'
import Loading from './Loading'


const ShoppingProducts=lazy(()=>import('./shoppingproducts'))
const ShoppingDetails=lazy(()=>import('./shoppingdetails'))
export function ShoppingIndex() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShoppingLogin />} />
<Route   path="/forgotpassword"   element={
            <Suspense   fallback={<Loading   />}>
<ForgotPassword  />
            </Suspense>

}  />
          <Route path="dashboard" element={<ShoppingDashboard />}>

          <Route path="products/:terms" element={
            <Suspense   fallback={<Loading   />}>
          <ShoppingProducts />
          </Suspense>
          }>
   <Route path="details/:products" element={
   <Suspense   fallback={<Loading   />}>
   <ShoppingDetails />
   </Suspense>

   } />
</Route>

            <Route path="products" element={
               <Suspense   fallback={<Loading   />}>

            <ShoppingProducts />
                    </Suspense>

          } >
            <Route path="details/:products" element={
            
            <Suspense   fallback={<Loading   />}>

            <ShoppingDetails />
            </Suspense>

            } />
            </Route>

            <Route path="produc/:categories" element={
            
            <Suspense   fallback={<Loading   />}>

            <ShoppingProducts />
            </Suspense>

            }>
              <Route path="details/:products" element={
                          <Suspense   fallback={<Loading   />}>

              <ShoppingDetails />
              </Suspense>

              } />
            </Route>

            </Route>

         
        </Routes>
      </BrowserRouter>
    </div>
  )
}
