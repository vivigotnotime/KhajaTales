import { useState, useEffect } from 'react';
import { FiPackage, FiClock, FiCheckCircle } from 'react-icons/fi';

export default function OrdersManagement() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await axios.get('/api/admin/orders');
      setOrders(res.data);
    };
    fetchOrders();
  }, []);

  const updateOrderStatus = async (orderId, newStatus) => {
    await axios.patch(`/api/admin/orders/${orderId}`, { status: newStatus });
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status === statusFilter);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Orders Management</h1>
        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded px-3 py-1"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredOrders.map(order => (
          <div key={order.id} className="border rounded-lg p-4">
            <div className="flex justify-between">
              <span>Order #{order.id}</span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {order.status}
              </span>
            </div>
            <div className="mt-2 flex gap-4">
              <button 
                onClick={() => updateOrderStatus(order.id, 'processing')}
                className="flex items-center gap-1 text-sm text-blue-500"
              >
                <FiClock /> Mark as Processing
              </button>
              <button 
                onClick={() => updateOrderStatus(order.id, 'delivered')}
                className="flex items-center gap-1 text-sm text-green-500"
              >
                <FiCheckCircle /> Mark as Delivered
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}