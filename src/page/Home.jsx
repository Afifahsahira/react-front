import React, { useState } from "react";
import sushiMenu from "../Data/Menu.js";
import Cart from "../component/Cart.jsx";
import MenuList from "../component/MenuList.jsx";
import HeroSection from "../component/HeroSection.jsx";
import CategoryFilter from "../component/CategoryFilter.jsx";
import AboutSection from "../component/AboutSection.jsx";
import ExApi from "../component/fakestore.jsx"; // Import ExApi

const Home = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderType, setOrderType] = useState("dine-in");
  const [tableNumber, setTableNumber] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [note, setNote] = useState("");
  const [menu, setMenu] = useState(sushiMenu);

  // ARRAY
  const categories = ["All", ...new Set(sushiMenu.map((item) => item.kategori))];

  // Tambah ke cart + kurangi stok
  const addToCart = (id) => {
    // Determine if the item is from sushiMenu or external API
    let product = menu.find((item) => item.id === id);
    let isSushiMenu = !!product;

    if (!product) {
      // Try to find in API data (assuming ExApi passes items with same ID structure)
      product = { id, quantity: 1 }; // Placeholder; actual data should come from ExApi
    }

    // Kurangi stok menu (only for sushiMenu items)
    if (isSushiMenu) {
      setMenu((prevMenu) =>
        prevMenu.map((item) =>
          item.id === id && item.stok > 0
            ? { ...item, stok: item.stok - 1 }
            : item
        )
      );
    }

    // Update cart
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Hapus item dari cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Update jumlah item
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Hitung total harga
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Format harga (Rp)
  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  // Checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Keranjang belanja kosong!");
      return;
    }
    if (orderType === "dine-in" && tableNumber === "") {
      alert("Mohon masukkan nomor meja");
      return;
    }
    const orderSummary = {
      orderType,
      tableNumber: orderType === "dine-in" ? tableNumber : null,
      items: cart,
      totalPrice,
      note,
    };
    console.log("Ringkasan Pesanan:", orderSummary);
    alert(
      `Pesanan Berhasil!\nJenis Pesanan: ${orderType}\nNomor Meja: ${
        orderType === "dine-in" ? tableNumber : "-"
      }\nCatatan: ${note || "-"}\nTotal: ${formatPrice(totalPrice)}`
    );
    setCart([]);
    setTableNumber("");
    setNote("");
    setShowCart(false);
  };

  const filteredMenu =
    selectedCategory === "All"
      ? menu
      : menu.filter(
          (item) =>
            item.kategori.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="Home pb-10" id="home">
      <div className="container mx-auto px-4">
        {/* Tombol Keranjang */}
        <div className="fixed top-5 right-8 z-70">
          <button
            onClick={() => setShowCart(!showCart)}
            className="bg-sky-500 text-white p-3 rounded-full shadow-lg hover:bg-sky-600 transition-all relative"
          >
            <i className="ri-shopping-cart-line text-xl"></i>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Cart */}
        <Cart
          cart={cart}
          showCart={showCart}
          setShowCart={setShowCart}
          orderType={orderType}
          setOrderType={setOrderType}
          tableNumber={tableNumber}
          setTableNumber={setTableNumber}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          handleCheckout={handleCheckout}
          formatPrice={formatPrice}
          totalPrice={totalPrice}
          note={note}
          setNote={setNote}
        />

        {/* Hero Section */}
        <HeroSection />

        {/* About */}
        <AboutSection />

        {/* Menu Section */}
        <div className="Layanan gap-20 pt-20 md:pt-32" id="layanan">
          <div className="text-center mb-8">
            <h2 className="lg:text-5xl/tight text-3xl font-medium mb-7">
              Menu Kami
            </h2>
            <p className="text-base/loose">
              Silahkan pesan sushi yang anda inginkan
            </p>
          </div>

          {/* Filter Kategori */}
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Daftar Menu */}
          <MenuList
            sushiMenu={filteredMenu}
            addToCart={addToCart}
            formatPrice={formatPrice}
          />

          {/* External API Products Section */}
          <ExApi addToCart={addToCart} formatPrice={formatPrice} />
        </div>
      </div>
    </div>
  );
};

export default Home;