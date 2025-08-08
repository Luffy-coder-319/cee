import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Product } from '../data/products';

interface ProductFormProps {
  onSubmit: (product: Product) => void;
  onCancel: () => void;
  initialProduct?: Product;
}

const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, onCancel, initialProduct }) => {
  const [product, setProduct] = useState<Product>({
    id: initialProduct?.id || Date.now().toString(),
    name: initialProduct?.name || '',
    description: initialProduct?.description || '',
    category: initialProduct?.category || 'birthday',
    price: initialProduct?.price || 0,
    servings: initialProduct?.servings || '',
    images: initialProduct?.images || [''],
    availability: initialProduct?.availability || true,
    featured: initialProduct?.featured || false,
    preparationTime: initialProduct?.preparationTime || '',
    ingredients: initialProduct?.ingredients || []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(product);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Product Name
          </label>
          <input
            type="text"
            id="name"
            value={product.name}
            onChange={(e) => setProduct(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
            Price
          </label>
          <input
            type="number"
            id="price"
            value={product.price}
            onChange={(e) => setProduct(prev => ({ ...prev, price: Number(e.target.value) }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            required
            step="0.01"
            min="0"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={product.category}
            onChange={(e) => setProduct(prev => ({ ...prev, category: e.target.value as Product['category'] }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          >
            <option value="">Select Category</option>
            <option value="birthday">Birthday</option>
            <option value="wedding">Wedding</option>
            <option value="anniversary">Anniversary</option>
            <option value="graduation">Graduation</option>
          </select>
        </div>

        <div>
          <label htmlFor="servings" className="block text-sm font-medium text-gray-700 mb-2">
            Servings
          </label>
          <input
            type="text"
            id="servings"
            value={product.servings}
            onChange={(e) => setProduct(prev => ({ ...prev, servings: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          id="description"
          value={product.description}
          onChange={(e) => setProduct(prev => ({ ...prev, description: e.target.value }))}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={4}
        />
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="availability"
            checked={product.availability}
            onChange={(e) => setProduct(prev => ({ ...prev, availability: e.target.checked }))}
            className="h-5 w-5 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
          />
          <label htmlFor="availability" className="ml-2 text-sm text-gray-700">
            Available
          </label>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-pink-600 text-white rounded-xl hover:bg-pink-700 transition-colors"
        >
          {initialProduct ? 'Update Product' : 'Add Product'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
