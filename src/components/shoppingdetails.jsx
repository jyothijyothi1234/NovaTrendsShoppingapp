import React, { useEffect, useState } from 'react'
import { useOutletContext, useParams, Link } from 'react-router-dom'
import axios from 'axios'

 function ShoppingDetails() {
  const context = useOutletContext()
  const { products, categories,terms } = useParams()
  const [details, setDetails] = useState({
    id: 0,
    title: null,
    price: 0,
    description: null,
    category: null,
    image: null,
    rating: {
      rate: 0,
      count: 0,
    },
  })

  const fetchingDetails = () => {


    if(products){

      axios
      .get(`https://fakestoreapi.com/products/${products}`)
      .then((response) => {
        setDetails(response.data)
      })
    }else if(terms){

      axios
      .get(`https://fakestoreapi.com/products/${terms}`)
      .then((response) => {
        setDetails(response.data)
      })
    }
   
  }
  useEffect(() => {
    fetchingDetails()
  }, [products,terms])
  return (
    <div>
      <div>
        {details && (
          <div
            className="card mb-3 m-5  "
            style={{ width: '400px' }}
            key={details.id}
          >
            <span
              className=" fw-bold p-4 text-primary"
              style={{ fontSize: '27px' }}
            >
              Product Details
            </span>

            <div className="card-img-top d-flex flex-row ">
              <img
                src={details.image}
                alt="not found"
                style={{
                  height: '220px',
                  width: '100%',
                  objectFit: 'contain',
                }}
              />
            </div>
            <div className="card-body">
              <div className="card-header  overflow-hidden ">
                <h1
                  className=" fw-bold text-black"
                  style={{ fontSize: '18px' }}
                >
                  {details.title}
                </h1>
              </div>
              <div className="card-title p-1 ">
                <h1 className="fs-5 fw-bold">Description:</h1>
                <h1
                  className=" fw-semibold"
                  style={{
                    paddingLeft: '10px',
                    fontSize: '13px',
                  }}
                >
                  {details.description}
                </h1>
              </div>

              <div className="card-text">
                <span className="bi bi-tag  " style={{ marginLeft: '18px',paddingRight:"10px" }}>
                </span>
                <span className="fs-5 fw-bold">Price:</span>

                <span
                  className="  text-primary fw-bold"
                  style={{ paddingLeft: '30px', fontSize: '20px' }}
                >
                  ${details.price}
                </span>
              </div>

              <div className="card-footer">
                <div>
                  <span
                    className="bi bi-star fs-5 fw-bold "
                    style={{ paddingRight: '7px' }}
                  ></span>
                  <span className="fs-5 fw-bold">Rating:</span>

                  <span
                    className=" fw-semibold "
                    style={{ paddingLeft: '25px', fontSize: '20px' }}
                  >
                    {details.rating.rate}
                  </span>
                  <span className="bi bi-star-fill text-warning p-1"></span>
                </div>
                <div>
                  <span
                    className=" bi bi-person-fill text-secondary"
                    style={{ paddingRight: '14px' }}
                  ></span>
                  <span className="fs-5 fw-bold  ">Count:</span>

                  <span
                    className="fs-5 fw-bold"
                    style={{ paddingLeft: '30px', fontSize: '20px' }}
                  >
                    {details.rating.count}k
                  </span>
                </div>
              </div>
            </div>

            <button className=" p-2 border-primary text-primary  bg-primary">
              <Link
                to={`/dashboard/produc/${encodeURIComponent(categories)}`}
                className="text-white text-decoration-none fs-5"
              >
                <span className="bi bi-arrow-left"></span> Back to Products
              </Link>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ShoppingDetails;