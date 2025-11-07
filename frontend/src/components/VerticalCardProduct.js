import React, { useContext, useEffect, useRef, useState, useCallback } from 'react'
import fetchCategoryWiseProduct from '../helpers/fetchCategoryWiseProduct'
import displayINRCurrency from '../helpers/displayCurrency'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import addToCart from '../helpers/addToCart'
import Context from '../context'

const VerticalCardProduct = ({ category, heading }) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const loadingList = new Array(13).fill(null)

  const scrollElement = useRef()
  const { fetchUserAddToCart } = useContext(Context)

  const handleAddToCart = async (e, id) => {
    await addToCart(e, id)
    fetchUserAddToCart()
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    const response = await fetchCategoryWiseProduct(category)
    setData(response?.data || [])
    setLoading(false)
  }, [category])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const scrollRight = () => {
    scrollElement.current.scrollLeft += 300
  }

  const scrollLeft = () => {
    scrollElement.current.scrollLeft -= 300
  }

  return (
    <div className='container mx-auto px-4 my-6 relative'>
      <h2 className='text-2xl font-semibold py-4'>
        {heading || "Products"}
      </h2>

      <div className='relative'>
        <button
          aria-label="Scroll Left"
          className='bg-white shadow-md rounded-full p-2 absolute left-0 z-10 hidden md:block'
          onClick={scrollLeft}
        >
          <FaAngleLeft />
        </button>

        <button
          aria-label="Scroll Right"
          className='bg-white shadow-md rounded-full p-2 absolute right-0 z-10 hidden md:block'
          onClick={scrollRight}
        >
          <FaAngleRight />
        </button>

        <div
          className='flex items-center gap-4 md:gap-6 overflow-x-scroll scrollbar-none transition-all'
          ref={scrollElement}
        >
          {loading ? (
            loadingList.map((_, index) => (
              <div key={index} className='w-full min-w-[280px] md:min-w-[320px] bg-white rounded-sm shadow'>
                <div className='bg-slate-200 h-48 animate-pulse'></div>
                <div className='p-4 grid gap-3'>
                  <div className='bg-slate-200 h-4 animate-pulse rounded'></div>
                  <div className='bg-slate-200 h-4 animate-pulse rounded'></div>
                  <div className='bg-slate-200 h-6 animate-pulse rounded'></div>
                  <div className='bg-slate-200 h-8 animate-pulse rounded'></div>
                </div>
              </div>
            ))
          ) : (
            data.map((product) => (
              <Link
                key={product?._id}
                to={`product/${product?._id}`}
                className='w-full min-w-[280px] md:min-w-[320px] bg-white rounded-sm shadow'
              >
                <div className='bg-slate-200 h-48 p-4 flex justify-center items-center'>
                  <img
                    src={product.productImage[0]}
                    alt={product?.productName || "Product Image"}
                    className='object-scale-down h-full hover:scale-110 transition-all mix-blend-multiply'
                  />
                </div>

                <div className='px-4 py-2 grid gap-1'>
                  <h3 className='font-medium text-base md:text-lg text-ellipsis line-clamp-1 text-black'>
                    {product?.productName}
                  </h3>
                  <p className='capitalize text-slate-500'>{product?.category}</p>

                  <div className='flex gap-3'>
                    <p className='text-red-600 font-medium'>
                      {displayINRCurrency(product?.sellingPrice)}
                    </p>
                    <p className='text-slate-500 line-through'>
                      {displayINRCurrency(product?.price)}
                    </p>
                  </div>

                  <button
                    className='text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-full'
                    onClick={(e) => handleAddToCart(e, product?._id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default VerticalCardProduct
