import React, { useState } from 'react';
import { MdModeEditOutline } from "react-icons/md";
import AdminEditProduct from './AdminEditProduct';
import displayINRCurrency from '../helpers/displayCurrency';

const AdminProductCard = ({ data, fetchdata }) => {
  const [editProduct, setEditProduct] = useState(false);

  const firstImage = data?.productImage?.[0] || 'https://via.placeholder.com/150';

  return (
    <div className='bg-white p-4 rounded shadow'>
      <div className='w-40'>
        <div className='w-32 h-32 flex justify-center items-center'>
          <img
            src={firstImage}
            alt={data?.productName || 'Product'}
            className='mx-auto object-cover h-full'
          />
        </div>

        <h1 className='text-ellipsis line-clamp-2 mt-2'>{data.productName || 'No Name'}</h1>

        <div className='flex justify-between items-center mt-1'>
          <p className='font-semibold'>
            {displayINRCurrency(data.sellingPrice || 0)}
          </p>

          <div
            className='w-fit p-2 bg-green-100 hover:bg-green-600 rounded-full hover:text-white cursor-pointer'
            onClick={() => setEditProduct(true)}
          >
            <MdModeEditOutline />
          </div>
        </div>
      </div>

      {editProduct && (
        <AdminEditProduct
          productData={data}
          onClose={() => setEditProduct(false)}
          fetchdata={fetchdata}
        />
      )}
    </div>
  )
}

export default AdminProductCard;
