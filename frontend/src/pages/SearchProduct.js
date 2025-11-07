import React, { useEffect, useState, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import SummaryApi from '../common'
import VerticalCard from '../components/VerticalCard'

const SearchProduct = () => {
  const { search } = useLocation()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchProduct = useCallback(async () => {
    setLoading(true)
    const response = await fetch(`${SummaryApi.searchProduct.url}${search}`)
    const dataResponse = await response.json()
    setData(dataResponse.data)
    setLoading(false)
  }, [search])

  useEffect(() => {
    fetchProduct()
  }, [fetchProduct])

  return (
    <div className='container mx-auto p-4'>
      {loading && <p className='text-lg text-center'>Loading...</p>}

      <p className='text-lg font-semibold my-3'>
        Search Results : {data.length}
      </p>

      {!loading && data.length === 0 && (
        <p className='bg-white text-lg text-center p-4'>No Data Found...</p>
      )}

      {!loading && data.length > 0 && (
        <VerticalCard loading={loading} data={data} />
      )}
    </div>
  )
}

export default SearchProduct
