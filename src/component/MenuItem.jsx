import React from "react";

export default function MenuItem({ item, addToCart, formatPrice }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.onerror = null;  //penanganan kesalahan
          e.target.src =
            "https://via.placeholder.com/400x300?text=Menu+Tidak+Tersedia";
        }}
      />
      <div className="p-6">
        <h3 className="lg:text-2xl/tight text-3xl font-medium mb-7">
          {item.name}
        </h3>
        <p className="text-base/loose">{item.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sky-500 font-bold">
            {formatPrice(item.price)}
          </span>
          <p className="mt-1 text-sm">
            Stok: {item.stok > 0 ? item.stok : "Habis"}
          </p>
        </div>

        {/*  Tombol Pesan Sekarang */}
        <button
          onClick={() => addToCart(item.id)}
          disabled={item.stok === 0}
          className={`mt-4 w-full py-2 rounded-full text-white transition-colors ${
            item.stok === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-sky-500 hover:bg-sky-600"
          }`}
        >
          {item.stok > 0 ? "Pesan Sekarang" : "Stok Habis"}
        </button>
      </div>
    </div>
  );
}
