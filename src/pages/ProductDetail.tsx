import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Heart, Star, Clock, Users, ChefHat } from 'lucide-react';
import { getProductById } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { dispatch } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [customization, setCustomization] = useState('');
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const product = id ? getProductById(id) : null;

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/gallery" className="text-pink-600 hover:text-pink-700 font-medium">
            ← Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        customization: customization || undefined
      }
    });
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/gallery"
            className="inline-flex items-center text-pink-600 hover:text-pink-700 font-medium transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Gallery
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow ${
                      selectedImage === index ? 'ring-2 ring-pink-500' : ''
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm font-medium text-pink-600 capitalize bg-pink-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                {product.featured && (
                  <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}
                {!product.availability && (
                  <span className="text-sm font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full">
                    Out of Stock
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <div className="text-3xl font-bold text-pink-600 mb-6">R{product.price}</div>
              <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {product.servings && (
                <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm">
                  <Users className="h-6 w-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">Servings</div>
                    <div className="text-gray-600">{product.servings}</div>
                  </div>
                </div>
              )}
              
              {product.preparationTime && (
                <div className="flex items-center space-x-3 p-4 bg-white rounded-xl shadow-sm">
                  <Clock className="h-6 w-6 text-pink-600" />
                  <div>
                    <div className="font-medium text-gray-900">Prep Time</div>
                    <div className="text-gray-600">{product.preparationTime}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Ingredients */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <ChefHat className="h-6 w-6 text-pink-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">Ingredients</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span className="text-gray-700">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customization */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Special Requests</h3>
              <textarea
                value={customization}
                onChange={(e) => setCustomization(e.target.value)}
                placeholder="Any special customizations or dietary requirements? (e.g., sugar-free, specific colors, custom message)"
                rows={4}
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
              />
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.availability}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-3 ${
                  product.availability
                    ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white hover:from-pink-700 hover:to-rose-700 transform hover:scale-105 shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="h-6 w-6" />
                <span>{product.availability ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>

              {isAddedToCart && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <p className="text-green-800 font-medium">✓ Added to cart successfully!</p>
                </div>
              )}

              <div className="flex space-x-4">
                <a
                  href={`https://wa.me/27616913511?text=Hi! I'm interested in ordering the ${product.name} for R${product.price}. ${customization ? `Special requests: ${customization}` : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-6 border-2 border-pink-600 text-pink-600 font-semibold rounded-xl hover:bg-pink-600 hover:text-white transition-all duration-200 text-center"
                >
                  Order via WhatsApp
                </a>
                <button className="p-3 border-2 border-gray-300 text-gray-600 rounded-xl hover:border-pink-600 hover:text-pink-600 transition-colors">
                  <Heart className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Customer Reviews */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Customer Reviews</h3>
              <div className="space-y-4">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">Sarah M.</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    "Absolutely beautiful cake! The attention to detail was incredible and it tasted amazing. Will definitely order again!"
                  </p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">Michael K.</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    "Perfect for our celebration. The cake was not only beautiful but also delicious. Highly recommended!"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;