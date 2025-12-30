import React from 'react';

const ProductList = ({ products, onSelect }) => {
  console.log("📦 [Child] ProductList rendered");

  return (
    <div style={{ marginTop: '20px', textAlign: 'left' }}>
      <h3>Click a product to "Buy" it (Changes Total)</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map((product) => (
          <li key={product.id} style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
            <strong>{product.name}</strong> - ${product.price}
            <button 
              onClick={() => onSelect(product.name, product.id)} 
              style={{ marginLeft: '15px', cursor: 'pointer', backgroundColor: '#28a745' }}
            >
              Buy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;