import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'remixicon/fonts/remixicon.css';

export default function ExApi({ addToCart, formatPrice }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/products")
      .then((response) => {
        console.log('Raw API Response:', response);
        console.log('Response Data:', response.data);
        let productsData = [];

        // Handle different response structures
        if (Array.isArray(response.data)) {
          productsData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          productsData = response.data.data;
        } else if (response.data && Array.isArray(response.data.products)) {
          productsData = response.data.products;
        } else {
          console.error('Unexpected response format:', response.data);
          setError('Format data tidak valid: Harus berupa array');
          setLoading(false);
          return;
        }

        // Map data to match expected structure
        productsData = productsData.map(item => ({
          ...item,
          id: `api_${item.id}`,
          name: item.title || item.name || 'Unnamed Product',
          kategori: item.category || 'Uncategorized',
          stok: item.stok || 10,
          description: item.description || 'Deskripsi tidak tersedia',
          price: item.price ? item.price * 15000 : 0, // Convert to IDR
          image: item.image || 'https://via.placeholder.com/400x300?text=Produk',
          rating: item.rating || { rate: 0 },
        }));

        setData(productsData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('API Error:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Handle add to cart with stock check
  const handleAddToCart = (item) => {
    if (item.stok > 0) {
      setData(prevData =>
        prevData.map(dataItem =>
          dataItem.id === item.id
            ? { ...dataItem, stok: dataItem.stok - 1 }
            : dataItem
        )
      );
      addToCart(item);
    } else {
      alert('Stok produk habis!');
    }
  };

  const categories = ['all', ...(Array.isArray(data) ? [...new Set(data.map(item => item.kategori))] : [])];
  const filteredData = selectedCategory === 'all' ? data : data.filter(item => item.kategori === selectedCategory);

  if (loading) {
    return (
      <section id="Api" className="container mx-auto px-4 py-20">
        <div className="flex justify-center items-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-sky-400 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Memuat produk...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="Api" className="container mx-auto px-4 py-20">
        <div className="text-center py-20">
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-8 max-w-md mx-auto">
            <i className="ri-error-warning-line text-6xl text-red-500 mb-4"></i>
            <h3 className="text-2xl font-semibold text-red-800 mb-3">Terjadi Kesalahan</h3>
            <p className="text-red-600 mb-6">{error}</p>
            <button
              onClick={() => {
                setLoading(true);
                setError(null);
                axios.get("http://localhost:8000/api/products")
                  .then((response) => {
                    let productsData = [];
                    if (Array.isArray(response.data)) {
                      productsData = response.data;
                    } else if (response.data && Array.isArray(response.data.data)) {
                      productsData = response.data.data;
                    } else if (response.data && Array.isArray(response.data.products)) {
                      productsData = response.data.products;
                    } else {
                      setError('Format data tidak valid: Harus berupa array');
                      setLoading(false);
                      return;
                    }
                    productsData = productsData.map(item => ({
                      ...item,
                      id: `api_${item.id}`,
                      name: item.title || item.name || 'Unnamed Product',
                      kategori: item.category || 'Uncategorized',
                      stok: item.stok || 10,
                      description: item.description || 'Deskripsi tidak tersedia',
                      price: item.price ? item.price * 15000 : 0,
                      image: item.image || 'https://via.placeholder.com/400x300?text=Produk',
                      rating: item.rating || { rate: 0 },
                    }));
                    setData(productsData);
                    setLoading(false);
                  })
                  .catch((err) => {
                    setError(err.message);
                    setLoading(false);
                  });
              }}
              className="bg-sky-400 hover:bg-sky-500 transition-all py-2 px-6 text-white shadow rounded-full"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <section id="Api" className="container mx-auto px-4 py-20">
        <div className="text-center py-20">
          <i className="ri-inbox-line text-8xl text-gray-300 mb-4"></i>
          <h3 className="text-2xl font-semibold text-gray-700 mb-2">Tidak Ada Produk</h3>
          <p className="text-gray-500">Belum ada produk yang tersedia saat ini.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="Api" className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="lg:text-5xl/tight text-3xl font-medium mb-4">
          Produk dari <span className="font-bold text-sky-400 underline">External API</span>
        </h1>
        <p className="text-base/relaxed text-gray-600 max-w-2xl mx-auto">
          Jelajahi koleksi produk terbaik dari berbagai kategori
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full border-2 transition-all duration-300 font-medium ${
              selectedCategory === cat
                ? 'bg-sky-400 text-white border-sky-400 shadow-lg'
                : 'bg-white text-sky-400 border-sky-400 hover:bg-sky-50'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {filteredData.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredData.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/400x300?text=Produk";
                }}
              />
              <div className="p-6">
                <h3 className="lg:text-2xl/tight text-xl font-medium mb-3 line-clamp-2 min-h-[3.5rem]">
                  {item.name}
                </h3>
                <p className="text-base/loose mb-3 text-gray-600">{item.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sky-400 font-bold text-xl">
                    {formatPrice(item.price)}
                  </span>
                  {item.rating && (
                    <div className="flex items-center gap-1 text-yellow-500">
                      <i className="ri-star-fill"></i>
                      <span className="text-sm font-medium text-gray-700">
                        {item.rating.rate}
                      </span>
                    </div>
                  )}
                </div>
                <p className="mt-1 text-sm mb-4">
                  Stok: {item.stok > 0 ? item.stok : "Habis"}
                </p>
                <button
                  onClick={() => handleAddToCart(item)}
                  disabled={item.stok === 0}
                  className={`w-full py-2 rounded-full text-white transition-colors ${
                    item.stok === 0
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-sky-400 hover:bg-sky-500"
                  }`}
                >
                  {item.stok > 0 ? "Pesan Sekarang" : "Stok Habis"}
                  <i className="ri-shopping-cart-line ms-1"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg">Tidak ada produk dalam kategori ini.</p>
        </div>
      )}
    </section>
  );
}