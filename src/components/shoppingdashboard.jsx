import React, { useCallback, useEffect, useState } from 'react'
import { useCookies } from 'react-cookie'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import mens from '../assets/mens clothesicon.png'
import womens from '../assets/womens clothesicon.png'
import axios from 'axios'
export function ShoppingDashboard() {
  const [cookies, setCookie, removeCookie] = useCookies(['username'])
  const [categories, setCategories] = useState([])
  const [count, setCount] = useState(0)
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')

  const handlerCart = useCallback((data) => {
    alert('item added to cart')
    cart.push(data)

    setCount(cart.length)
  }, [])
  const navigate = useNavigate()

  const SignOut = () => {
    removeCookie('username')
    navigate('/')
  }

  const handlerChange = (e) => {
    setSearch(e.target.value)
  }

  const fetching = () => {
    axios
      .get(`https://fakestoreapi.com/products/categories`)
      .then((response) => {
        setCategories(response.data)
        console.log(response.data)
      })
  }

  useEffect(() => {
    if (cookies['username']) {
      fetching()
    } else {
      navigate('/')
    }
  }, [categories])

  return (
    <div className="container-fluid">
      <div className="row">
        <header
          className="d-flex flex-row justify-content-between bg-primary py-3 align-items-center position-fixed top-0 w-100"
          style={{ zIndex: 1000 }}
        >
          <span className="bi bi-bag text-white fs-4 mx-5">
            <span className="mx-3 fw-bold text-white">ShoppingPage</span>
          </span>
          <div>
            <div className="input-group ">
              <input
                onChange={handlerChange}
                value={search}
                className="form-control  "
                placeholder="Search products..."
              />

              <button
                type="submit"
                className="bi bi-search  bg-light border border-light"
                onClick={() => {
                  navigate(`/dashboard/products/${search}`)
                  setSearch('')
                }}
              ></button>
            </div>
          </div>
          <div className="mx-5 ">
            <span className="bi bi-person-circle mx-2"></span>
            <span className="text-white mx-2">{cookies['username']}</span>
            <button
              className="btn btn-warning bi bi-cart3   position-relative"
              data-bs-target="#cart"
              data-bs-toggle="offcanvas"
            >
              <span className="position-absolute badge rounded rounded-2 bg-danger">
                {count}
              </span>
            </button>

            <div className="offcanvas offcanvas-end" id="cart">
              <div className="offcanvas-header">
                <h2>Your Cart Items</h2>
                <button
                  className="btn btn-close"
                  data-bs-dismiss="offcanvas"
                ></button>
              </div>
              <div className="offcanvas-body">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Preview</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item, index) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>
                          <img
                            src={item.image}
                            alt="not found"
                            style={{ height: '50px', width: '20px' }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <button
              className="bg-danger border-danger rounded-1 text-white"
              onClick={SignOut}
              style={{ marginLeft: '18px' }}
            >
              Signout
            </button>
          </div>
        </header>
      </div>

      <section style={{ marginTop: '80px' }}>
        <div className="row">
          <div className="col-2 position-fixed " style={{ zindex: 1000 }}>
            <aside>
              <h1 className="fs-5 fw-bold mx-4 mt-3">CATEGORIES</h1>

              {categories.map((item) => (
                <div key={item} className="d-flex flex-row mx-4 mb-3">
                  {item === 'electronics' ? (
                    <span className="bi bi-laptop mt-1"></span>
                  ) : item === 'jewelery' ? (
                    <span className="bi bi-gem mt-1"></span>
                  ) : item === "men's clothing" ? (
                    <span className="mt-1">
                      <img
                        src={mens}
                        alt="not found"
                        style={{ height: '20px' }}
                      />
                    </span>
                  ) : item === "women's clothing" ? (
                    <span className="mt-1">
                      <img
                        src={womens}
                        alt="not found"
                        style={{ height: '20px' }}
                      />
                    </span>
                  ) : null}

                  <span
                    className="fw-semibold mx-2 p-1 "
                    style={{ fontSize: '16px' }}
                  >
                    <Link
                      className="text-decoration-none text-primary p-1 rounded-1"
                      to={`/dashboard/produc/${encodeURIComponent(item)}`}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = '#6c757d')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = '')
                      }
                    >
                      {item}
                    </Link>
                  </span>
                </div>
              ))}

              <div
                className=" bg-body-secondary p-4 "
                style={{ height: 'auto', marginLeft: '22px', width: '200px' }}
              >
                <div>
                  <h1
                    style={{ fontSize: '25px', paddingLeft: '14px' }}
                    className="text-primary "
                  >
                    Big Sale!
                  </h1>
                </div>
                <div>
                  <h1 style={{ fontSize: '17px' }}> Get up to 50% off</h1>
                  <h1 style={{ fontSize: '17px' }}>on selected items</h1>
                </div>

                <div>
                  <span
                    className="bi bi-cart4 text-primary "
                    style={{ fontSize: '150px' }}
                  ></span>
                </div>

                <button
                  className="bg-primary text-white border border-primary rounded-1 p-2"
                  style={{ marginLeft: '24px' }}
                  onClick={() => navigate(`/dashboard/products`)}
                >
                  Shop Now
                </button>
              </div>
            </aside>
          </div>

          <div className="col-10  " style={{ marginLeft: '200px' }}>
            <Outlet context={{ categories, handlerCart }} />
          </div>
        </div>
      </section>
    </div>
  )
}
