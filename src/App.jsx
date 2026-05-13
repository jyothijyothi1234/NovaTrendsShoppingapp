import { ShoppingIndex } from "./components/shoppingindex"

import  "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap-icons/font/bootstrap-icons.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"
import { CookiesProvider } from "react-cookie"

function App() {

  return (
  <div>
    <CookiesProvider>
    <ShoppingIndex    />

    </CookiesProvider>
  </div>
      
  )
}

export default App
