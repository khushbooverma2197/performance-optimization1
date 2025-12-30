import React, { useState, useMemo, useCallback } from 'react';
import ProductList from './ProductList';

const ProductDashboard = () => {
  const [count, setCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState('None');

  // We move products into state so we can actually modify them
  const [products, setProducts] = useState([
    { id: 1, name: 'MacBook Pro', price: 2000 },
    { id: 2, name: 'iPhone 15', price: 1000 },
    { id: 3, name: 'iPad Air', price: 600 },
    { id: 4, name: 'AirPods', price: 200 },
  ]);

  // OPTIMIZATION: This only runs when the 'products' array is modified
  const totalPrice = useMemo(() => {
    console.log("🧮 [Memo] Products changed! Recalculating Total...");
    return products.reduce((sum, item) => sum + item.price, 0);
  }, [products]); 

  // OPTIMIZATION: memoized function
  const handleSelect = useCallback((name, id) => {
    setSelectedProduct(name);
    
    // ACTION: Remove the selected product to show the Total Price changing
    setProducts((prevProducts) => prevProducts.filter(p => p.id !== id));
  }, []); 

  return (
    <div className="dashboard-container">
      <h2>Product Dashboard</h2>
      
      <div className="stats-box">
        <p><strong>Total Inventory Value:</strong> ${totalPrice}</p>
        <p><strong>Last Selected:</strong> {selectedProduct}</p>
      </div>

      <div className="counter-box">
        <p>Counter: {count}</p>
        <button onClick={() => setCount(c => c + 1)}>Increment Counter</button>
        <p><small>Clicking this triggers re-render but NOT recalculation.</small></p>
      </div>

      <hr />

      {products.length > 0 ? (
        <ProductList products={products} onSelect={handleSelect} />
      ) : (
        <p>No products left! <button onClick={() => window.location.reload()}>Reset List</button></p>
      )}
    </div>
  );
};

export default ProductDashboard;