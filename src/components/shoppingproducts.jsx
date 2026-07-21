import React, { useEffect, useState } from 'react'
import {  Outlet, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import axios from 'axios'

 function ShoppingProducts() {
  const navigate = useNavigate()
 const {handlerCart}=useOutletContext()
  const [products, setProducts] = useState([
    {
      id: 0,
      title: null,
      price: 0,
      category: null,
      image: null,
      rating: {
        rate: 0,
        count: 0,
      },
    },
  ])


  const addCart=(item)=>{
    handlerCart(item)
  }
  
  const { categories,terms } = useParams()
  const fetchingProducts = () => {
    if(categories){

      axios.get(
        `https://fakestoreapi.com/products/category/${categories}`
      )
      .then((response)=>{
         setProducts(response.data)
      })

   }
   else if (terms) {

     axios.get(`https://fakestoreapi.com/products`)
    .then((response) => {

      const searchData = response.data.filter((item) =>
        item.title.toLowerCase().includes(terms.toLowerCase())
      )

      setProducts(searchData)

    })

  }
   else{

      axios.get(
        `https://fakestoreapi.com/products`
      )
      .then((response)=>{
         setProducts(response.data)
      })

   }
  }

  useEffect(() => {

    fetchingProducts()
  }, [categories, terms])

  return (
    <div>
      <div   style={{marginLeft:"50px"}}>
        <h1 className="fs-2  fw-bold p-2">{categories}</h1>
        <p style={{ fontSize: '18px' }}>
          Browse our latest {categories} collections
        </p>
      </div>

      <div className="d-flex flex-row">
        <div className="d-flex flex-row justify-content-center flex-wrap ">
          {products.map((item) => (
            <div
              className="card mb-3 m-5  "
              style={{ width: '250px' }}
              key={item.id}
            >
              <div className="card-img-top d-flex flex-row ">
                <img
                  src={item.image}
                  alt="not found"
                  style={{
                    height: '220px',
                    width: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>
              <div className="card-body">
                <div
                  className="card-header  overflow-hidden "
                  style={{ height: '62px' }}
                >
                  <h1
                    className=" fw-bold text-black"
                    style={{ fontSize: '15px' }}
                  >
                    {item.title}
                  </h1>
                </div>

                <div className="card-text">
                  <h1
                    className="  text-primary fw-bold"
                    style={{ paddingLeft: '10px', fontSize: '20px' }}
                  >
                    ${item.price}
                  </h1>
                </div>

                <div className="card-footer">
                  <div>
                    <span className="bi bi-star-fill text-warning p-1"></span>

                    <span
                      className=" fw-semibold"
                      style={{ fontSize: '20px', paddingLeft: '10px' }}
                    >
                      {item.rating.rate}
                    </span>
                  </div>
                  <div>
                    <span className=" bi bi-person-fill text-secondary"></span>
                    <span
                      className="fs-5 fw-bold"
                      style={{ paddingLeft: '10px' }}
                    >
                      {item.rating.count}k
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ position: 'relative' }}>
                <span
                  className="bi bi-eye text-primary "
                  style={{
                    position: 'absolute',
                    top: '1px',
                    padding: '4px 0px 2px 5px',
                  }}
                ></span>
                <span>
                  <button
                    className=" p-1 border-primary  bg-white  rounded-2 text-primary"
                    style={{ width: '50%',marginRight:"9px",fontSize:"15px"  }}
                    onClick={() => navigate(`details/${item.id}`)}
                  >
                    ViewDetails
                  </button>
                </span>

                <span
                  className="bi bi-cart"
                  style={{
                    position: 'absolute',
                    top: '1px',
                    color: 'white',
                    padding: '4px 0px 2px 8px',

                  }}
                ></span>
                <span>
                  <button
                    className=" p-1 border-primary text-white bg-primary rounded-2"
                    onClick={() => addCart(item)}
                    style={{ width: '46%',fontSize:"15px" }}
                  >
                    Buy Now
                  </button>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div>
          <Outlet context={products} />
        </div>
     
      </div>
    </div>
  )
}


export  default React.memo(ShoppingProducts);