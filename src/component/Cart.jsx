// src/components/Cart.js
import React from "react";

export default function Cart({
  cart,
  showCart,
  setShowCart,
  orderType,
  setOrderType,
  tableNumber,
  setTableNumber,
  updateQuantity,
  removeFromCart,
  handleCheckout,
  formatPrice,
  totalPrice,
  note,
  setNote,
}) {
  if (!showCart) return null;
  //Jika nilai showCart adalah false, maka ekspresi !showCart akan bernilai true. 
  // Ketika kondisi tersebut true, kode akan segera menjalankan return null;. Ini memerintahkan React untuk tidak merender apa pun untuk komponen ini. Seluruh kode JSX yang ada di bawahnya akan diabaikan, dan komponen tidak akan muncul di layar.
  // Sebaliknya, jika nilai showCart adalah true, maka ekspresi !showCart akan bernilai false.
  // Kondisi if tidak terpenuhi, sehingga kode akan terus berjalan ke baris berikutnya, yang pada akhirnya akan merender JSX dari komponen Cart, sehingga keranjang belanja menjadi terlihat.

  return (
    <div className="fixed inset-0 bg-white z-40 overflow-y-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-base/loose">Keranjang Belanja</h2>
            <button
              onClick={() => setShowCart(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>
          </div>

          {cart.length === 0 ? (
            //Jika array cart kosong, ia akan menampilkan pesan dan ikon keranjang kosong.
            // Jika cart berisi item, ia akan merender seluruh UI keranjang belanja yang lebih kompleks.
            <div className="text-center py-10">
              <i className="ri-shopping-cart-line text-5xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Keranjang belanja kosong</p>
            </div>
          ) : (
            <>
              {/* Jenis Pesanan */}
              <div className="mb-6 border-b pb-4">
                <h3 className="font-bold mb-2">Jenis Pesanan</h3>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setOrderType("dine-in")}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                      orderType === "dine-in"
                        ? "bg-sky-500 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    Dine-in
                  </button>
                  <button
                    onClick={() => {
                      setOrderType("take-away");
                      setTableNumber("");
                    }}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                      orderType === "take-away"
                        ? "bg-sky-500 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    Take-away
                  </button>
                </div>
                {orderType === "dine-in" && (
                  <div className="mt-4">
                    <label
                      htmlFor="table-number"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Nomor Meja
                    </label>
                    <input
                      type="number"
                      id="table-number"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm p-2"
                      placeholder="Masukkan nomor meja Anda"
                    />
                  </div>
                )}
              </div>

              {/* Item dalam Cart */}
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center border-b pb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/400x300?text=Menu+Tidak+Tersedia";
                      }}
                    />
                    <div className="ml-4 flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                    <div className="flex items-center">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-200 w-8 h-8 rounded flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="mx-2">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 w-8 h-8 rounded flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 text-red-500 hover:text-red-700"
                    >
                      <i className="ri-delete-bin-line"></i>
                    </button>
                  </div>
                ))}
              </div>

              {/* Catatan & Checkout */}
              <div className="cart-note mt-6">
                <label className="block mb-1 font-medium">Catatan Pesanan:</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Catatan Tambahan"
                  className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  rows={3}
                />
              </div>

              <div className="cart-checkout mt-6 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold">Total:</span>
                  <span className="font-bold">{formatPrice(totalPrice)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="bg-sky-500 text-white py-2 px-4 hover:bg-sky-600 transition-colors"
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
