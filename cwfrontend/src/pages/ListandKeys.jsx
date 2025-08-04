import React, { useState } from 'react';

const ListandKeys = () => {
  const [list] = useState([
    { id: 1, name: "Vegan Thali", price: "Rs. 320" },
    { id: 2, name: "Quinoa Wrap", price: "Rs. 290" },
  ]);

  return (
    <div className="min-h-screen pt-24 px-6" style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <h1 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--accent)' }}>Available Products</h1>

      <div className="flex flex-wrap justify-center gap-6">
        {list.map((item) => (
          <div key={item.id} className="p-4 rounded shadow-md w-64" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-sm mt-1">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListandKeys;
