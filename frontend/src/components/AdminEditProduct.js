import React, { useState } from 'react';
import { CgClose } from "react-icons/cg";
import { FaCloudUploadAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import productCategory from '../helpers/productCategory';
import uploadImage from '../helpers/uploadImage';
import DisplayImage from './DisplayImage';
import SummaryApi from '../common';
import { toast } from 'react-toastify';

const AdminEditProduct = ({ onClose, productData, fetchdata }) => {
  const [data, setData] = useState({
    ...productData,
    productImage: productData?.productImage || [],
  });

  const [openFullScreenImage, setOpenFullScreenImage] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState("");

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleUploadProduct = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const uploadResponse = await uploadImage(file);
      if (!uploadResponse?.url) throw new Error("Upload failed");
      setData(prev => ({
        ...prev,
        productImage: [...prev.productImage, uploadResponse.url],
      }));
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed!");
    }
  };

  const handleDeleteProductImage = (index) => {
    const updatedImages = data.productImage.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, productImage: updatedImages }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(SummaryApi.updateProduct.url, {
        method: SummaryApi.updateProduct.method.toUpperCase(),
        credentials: 'include', // Make sure backend supports this
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.ok && responseData.success) {
        toast.success(responseData.message || "Product updated successfully!");
        onClose();
        fetchdata();
      } else {
        toast.error(responseData.message || "Failed to update product");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again!");
    }
  };

  return (
    <div className='fixed w-full h-full bg-slate-200 bg-opacity-35 top-0 left-0 flex justify-center items-center z-50'>
      <div className='bg-white p-4 rounded w-full max-w-2xl max-h-[80%] overflow-hidden'>

        <div className='flex justify-between items-center pb-3'>
          <h2 className='font-bold text-lg'>Edit Product</h2>
          <button className='text-2xl hover:text-red-600' onClick={onClose}>
            <CgClose />
          </button>
        </div>

        <form className='grid p-4 gap-2 overflow-y-scroll h-full' onSubmit={handleSubmit}>
          
          <label htmlFor='productName'>Product Name :</label>
          <input
            type='text' id='productName' name='productName'
            value={data.productName || ''} onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded' required
          />

          <label htmlFor='brandName' className='mt-3'>Brand Name :</label>
          <input
            type='text' id='brandName' name='brandName'
            value={data.brandName || ''} onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded' required
          />

          <label htmlFor='category' className='mt-3'>Category :</label>
          <select
            name='category' required
            value={data.category || ''} onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded'
          >
            <option value="">Select Category</option>
            {productCategory.map((cat, i) =>
              <option key={cat.value + i} value={cat.value}>{cat.label}</option>
            )}
          </select>

          <label className='mt-3'>Product Images :</label>
          <label htmlFor="uploadImageInput">
            <div className='p-2 bg-slate-100 border rounded h-32 flex justify-center items-center cursor-pointer'>
              <div className='text-slate-500 flex flex-col gap-2 items-center'>
                <FaCloudUploadAlt className='text-4xl' />
                <p className='text-sm'>Upload Product Image</p>
              </div>
              <input type='file' id='uploadImageInput' className='hidden'
                onChange={handleUploadProduct} />
            </div>
          </label>

          <div className='flex gap-2 flex-wrap'>
            {data.productImage?.length > 0 ? (
              data.productImage.map((img, index) => (
                <div key={img + index} className='relative group'>
                  <img
                    src={img} alt="Product"
                    width={80} height={80}
                    className='bg-slate-100 border cursor-pointer'
                    onClick={() => { setOpenFullScreenImage(true); setFullScreenImage(img); }}
                  />
                  <button
                    type="button"
                    className='absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden group-hover:block'
                    onClick={() => handleDeleteProductImage(index)}
                  >
                    <MdDelete />
                  </button>
                </div>
              ))
            ) : (
              <p className='text-red-600 text-xs'>*Please upload product image</p>
            )}
          </div>

          <label htmlFor='price' className='mt-3'>Price :</label>
          <input
            type='number' name='price' id='price'
            value={data.price || ''} onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded' required
          />

          <label htmlFor='sellingPrice' className='mt-3'>Selling Price :</label>
          <input
            type='number' name='sellingPrice' id='sellingPrice'
            value={data.sellingPrice || ''} onChange={handleOnChange}
            className='p-2 bg-slate-100 border rounded' required
          />

          <label htmlFor='description' className='mt-3'>Description :</label>
          <textarea
            name='description' value={data.description || ''}
            onChange={handleOnChange}
            className='h-28 bg-slate-100 border p-1 resize-none'
          />

          <button type="submit" className='px-3 py-2 bg-red-600 text-white hover:bg-red-700 mt-4'>
            Update Product
          </button>
        </form>
      </div>

      {openFullScreenImage && (
        <DisplayImage imgUrl={fullScreenImage} onClose={() => setOpenFullScreenImage(false)} />
      )}
    </div>
  )
}

export default AdminEditProduct;
