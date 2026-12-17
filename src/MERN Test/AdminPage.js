import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPage() {
  const [orders, setOrders] = useState([]);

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

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/orders/${id}`, { status: newStatus });
      fetchOrders();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await axios.delete(`http://localhost:5000/orders/${id}`);
      fetchOrders();
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  const totalRevenue = orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const pendingCount = orders.filter((item) => item.status !== 'Delivered' && item.status !== 'Cancelled').length;

  const styles = {
    dashboardContainer: {
      width: '100%',
    },
    statsRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '20px',
      marginBottom: '30px',
    },
    statCard: (accentColor) => ({
      backgroundColor: '#ffffff',
      padding: '22px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    //   borderLeft: `6px solid ${accentColor}`,
    }),
    statLabel: {
      fontSize: '14px',
      color: '#64748b',
      fontWeight: '600',
      textTransform: 'uppercase',
    },
    statValue: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#0f172a',
      marginTop: '6px',
    },
    ordersGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
      gap: '20px',
      width: '100%',
    },
    orderCard: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      padding: '18px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
      border: '1px solid #e2e8f0',
    },
    productImg: {
      width: '95px',
      height: '95px',
      objectFit: 'contain',
      padding: '4px',
      boxSizing: 'border-box',
      borderRadius: '8px',
      border: '1px solid #cbd5e1',
      backgroundColor: '#f8fafc',
    },
    select: {
      padding: '6px 10px',
      borderRadius: '6px',
      border: '1px solid #94a3b8',
      fontWeight: '600',
      backgroundColor: '#f8fafc',
      cursor: 'pointer',
    },
    deleteBtn: {
      padding: '7px 14px',
      backgroundColor: '#ef4444',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '13px',
    },
  };

  return (
    <div style={styles.dashboardContainer}>
      <center><h2 style={{ color: 'white', marginTop: 0, marginBottom: '20px' }}>Admin Order Management</h2></center>

      {/* Top Full-Width Summary Cards */}
      <div style={styles.statsRow}>
        <div style={styles.statCard('#3b82f6')}>
          <div style={styles.statLabel}>Total Orders</div>
          <div style={styles.statValue}>{orders.length}</div>
        </div>
        <div style={styles.statCard('#f59e0b')}>
          <div style={styles.statLabel}>Active / Pending Orders</div>
          <div style={styles.statValue}>{pendingCount}</div>
        </div>
        <div style={styles.statCard('#10b981')}>
          <div style={styles.statLabel}>Total Revenue</div>
          <div style={styles.statValue}>₹{totalRevenue.toLocaleString()}</div>
        </div>
      </div>

      {/* Orders Grid */}
      {orders.length === 0 ? (
        <p style={{ color: '#64748b' }}>No orders placed yet.</p>
      ) : (
        <div style={styles.ordersGrid}>
          {orders.map((item) => (
            <div key={item._id} style={styles.orderCard}>
              <img
                src={item.imageUrl || 'https://placehold.co'}
                alt={item.productName}
                style={styles.productImg}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co';
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <strong style={{ fontSize: '18px', color: '#0f172a' }}>{item.productName}</strong>
                  <select
                    value={item.status || 'Order Placed'}
                    onChange={(e) => handleStatusChange(item._id, e.target.value)}
                    style={styles.select}
                  >
                    <option value="Order Placed">Order Placed</option>
                    <option value="Pending">Pending</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <p style={{ margin: '4px 0', color: '#475569', fontSize: '14px' }}>
                  Price: ₹{item.price} | Qty: {item.quantity}
                </p>
                <p style={{ margin: '4px 0', fontWeight: 'bold', color: '#059669' }}>
                  Total: ₹{item.price * item.quantity}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <small style={{ color: '#94a3b8' }}>ID: {item._id.slice(-8)}</small>
                  <button style={styles.deleteBtn} onClick={() => handleDeleteOrder(item._id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
