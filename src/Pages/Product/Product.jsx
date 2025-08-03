import './Product.css';
import { useEffect, useState } from 'react';
import ProductCarousel from '../../Components/ProductCarousel/ProductCarousel';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../../Context/CartContext';
import { toast } from 'react-toastify';




function Product() {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  const { addToCart } = useCart();

 useEffect(() => {
  async function productDetails() {
    if (id) {
      try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        console.log("✅ API Response:", response.data); // ✅ Add this line
        setProduct(response.data);
      } catch (error) {
        console.error("❌ Failed to fetch product:", error);
      }
    }
  }
  productDetails();
}, [id]);

  if (!product) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className='ProductPage d-flex'>
      <div className='productImagesDiv halfDiv'>
        {product.images && product.images.length > 0 && (
          <ProductCarousel images={product.images} />
        )}
      </div>

      <div className='productInfoDiv halfDiv d-flex align-items-center'>
        <div className='d-flex flex-column gap-3 px-5'>
          <h1>{product.title}</h1>
          <h3>Price: ${product.price}</h3>
          <h5>Category: {product.category}</h5>
          <p>{product.description}</p>
        <button
  className='btn btn-primary btn-lg'
  onClick={() => {
    addToCart(product);
    toast.success(`${product.title} added to cart! 🛒`);
  }}
>
  Add to cart
</button>


        </div>
      </div>
    </div>
  );
}

export default Product;