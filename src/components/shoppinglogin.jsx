import { useFormik } from 'formik'
import React from 'react'
import { useCookies } from 'react-cookie'
import { useNavigate } from 'react-router-dom'
export function ShoppingLogin() {
  const navigate = useNavigate()
  const [cookies, setCookie, removeCookie] = useCookies(['username'])
  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    onSubmit: (data) => {
      if (data.password === 'jyothi') {
        setCookie('username', data.username)
        navigate('/dashboard')
      } else {
        alert('Invalid Password')
      }
    },
  })

  return (
    <div>
      <header style={{ textAlign: 'center', marginTop: '30px' }}>
        <h1 className="fw-bold fs-1 text-primary">Shopping</h1>
        <p className="fs-4">Shop your favourite products with the best deals</p>
      </header>
      <section
        className="border border-2  text-black rounded rounded-3 h-25 w-50 d-flex flex-row justify-content-center"
        style={{ marginLeft: '20%', backgroundColor: 'ButtonShadow' }}
      >
        <form onSubmit={formik.handleSubmit}>
          <h2 className="mx-5  mt-5 text-center fs-1 ">Login</h2>
          <p className="mb-4  fs-5">
            Welcome back! Please login to your account
          </p>
          <dl>
            <dt className="mb-2 fs-5">Username</dt>
            <dd className="mb-3  input-group border border-2  rounded ">
              <span className="input-group-text">
                <span
                  className="bi bi-person-circle"
                  style={{
                    marginRight: '3px',
                    marginTop: '7px',
                    marginLeft: '6px',
                  }}
                ></span>
              </span>

              <input
                type="text"
                className="form-control  "
                name="username"
                placeholder="Enter Your Username"
                onChange={formik.handleChange}
              />
            </dd>
            <dt className="mb-2  fs-5">Password</dt>
            <dd className="mb-3  input-group  border border-2  rounded">
              <span className="input-group-text">
                <span
                  className="bi bi-lock-fill"
                  style={{
                    marginRight: '3px',
                    marginTop: '7px',
                    marginLeft: '6px',
                  }}
                ></span>
              </span>

              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter Your Password"
                onChange={formik.handleChange}
              />

              <span className="input-group-text">
                <span
                  className="bi bi-eye-slash"
                  style={{
                    marginRight: '3px',
                    marginTop: '7px',
                    marginLeft: '6px',
                  }}
                ></span>
              </span>
            </dd>
          </dl>
          <div style={{ marginLeft: '60%' }}>
            <a href={'/forgotpassword'} style={{ fontSize: '15px' }}>
              Forgot Password ?
            </a>
          </div>
          <div className="mt-4 ">
            <button
              type="submit"
              className="w-100  p-1 fs-5 rounded rounded-2 bg-primary text-white btn btn-primary mb-5"
            >
              Login
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
