import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MiniEcommerce() {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imageUrl, setImageUrl] = useState('');
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('add');

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!productName || !price) {
      alert('Please enter product name and price');
      return;
    }

    const newProduct = {
      productName,
      price: Number(price),
      quantity: Number(quantity),
      imageUrl: imageUrl || 'https://placehold.co',
    };

    try {
      await axios.post('http://localhost:5000/orders', newProduct);
      setProductName('');
      setPrice('');
      setQuantity(1);
      setImageUrl('');
      fetchOrders();
      setActiveTab('track');
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return { bg: '#dcfce7', text: '#166534' };
      case 'Shipped': return { bg: '#dbeafe', text: '#1e40af' };
      case 'Cancelled': return { bg: '#fee2e2', text: '#991b1b' };
      default: return { bg: '#fef3c7', text: '#92400e' };
    }
  };

  const styles = {
    pageContainer: {
      width: '100%',
    },
    tabBar: {
      display: 'flex',
      gap: '15px',
      marginBottom: '25px',
      borderBottom: '2px solid #cbd5e1',
      paddingBottom: '15px',
    },
    tabBtn: (isActive) => ({
      padding: '12px 24px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: isActive ? '#0f172a' : '#e2e8f0',
      color: isActive ? '#fff' : '#334155',
      transition: '0.2s',
    }),
    formWrapper: {
      backgroundColor: '#ffffff',
      maxWidth: '650px',
      margin: '0 auto',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
    },
    formGroup: {
      marginBottom: '18px',
    },
    label: {
      display: 'block',
      marginBottom: '6px',
      fontWeight: '600',
      color: '#1e293b',
    },
    input: {
      width: '100%',
      padding: '12px',
      boxSizing: 'border-box',
      borderRadius: '8px',
      border: '1px solid #cbd5e1',
      fontSize: '15px',
      outline: 'none',
    },
    submitBtn: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '10px',
    },
    gridContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      width: '100%',
    },
    orderCard: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid #e2e8f0',
    },
    cardImg: {
      width: '100%',
      height: '200px',
      objectFit: 'contain',
      padding: '10px',
      boxSizing: 'border-box',       
      backgroundColor: '#f8fafc',
      borderBottom: '1px solid #e2e8f0',
    },
    cardBody: {
      padding: '18px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    badge: (status) => {
      const colors = getStatusColor(status);
      return {
        backgroundColor: colors.bg,
        color: colors.text,
        padding: '4px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
      };
    },
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.tabBar}>
        <button style={styles.tabBtn(activeTab === 'add')} onClick={() => setActiveTab('add')}>
          + Place New Order
        </button>
        <button style={styles.tabBtn(activeTab === 'track')} onClick={() => setActiveTab('track')}>
          📦 Track My Orders ({orders.length})
        </button>
      </div>

      {activeTab === 'add' && (
        <div style={styles.formWrapper}>
          <h2 style={{ marginTop: 0, color: '#0f172a', textAlign: 'center' }}>Place Your Order</h2>
          <form onSubmit={handleAddProduct}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Product Name</label>
              <input
                type="text"
                placeholder="e.g., Wireless Headphones"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Product Image URL</label>
              <input
                type="text"
                placeholder="Paste direct image link (https://...)"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ ...styles.formGroup, flex: 1 }}>
                <label style={styles.label}>Price (₹)</label>
                <input
                  type="number"
                  placeholder="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div style={{ ...styles.formGroup, flex: 1 }}>
                <label style={styles.label}>Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <button type="submit" style={styles.submitBtn}>
              Confirm & Place Order
            </button>
          </form>
        </div>
      )}

      {activeTab === 'track' && (
        <div>
          <h2 style={{ color: 'white', marginBottom: '20px' }}>Your Order History</h2>
          {orders.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: '16px' }}>No orders found. Place your first order!</p>
          ) : (
            <div style={styles.gridContainer}>
              {orders.map((item) => (
                <div key={item._id} style={styles.orderCard}>
                  <img
                    src={item.imageUrl || 'https://placehold.co'}
                    alt={item.productName}
                    style={styles.cardImg}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co';
                    }}
                  />
                  <div style={styles.cardBody}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '18px', color: '#0f172a' }}>{item.productName}</strong>
                      <span style={styles.badge(item.status)}>{item.status || 'Order Placed'}</span>
                    </div>
                    <p style={{ margin: 0, color: '#475569', fontSize: '14px' }}>
                      Price: ₹{item.price} × {item.quantity} pcs
                    </p>
                    <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#059669' }}>
                      Total: ₹{item.price * item.quantity}
                    </p>
                    <small style={{ color: '#94a3b8', marginTop: '4px' }}>ID: {item._id}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default MiniEcommerce;
