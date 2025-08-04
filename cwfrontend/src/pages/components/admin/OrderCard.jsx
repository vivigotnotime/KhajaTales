import React from 'react';
import { FiPackage, FiClock, FiCheckCircle, FiTruck } from 'react-icons/fi';
import { format } from 'date-fns';

const OrderCard = ({ 
  order, 
  onStatusChange,
  showActions = false,
  className = ''
}) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  return (
    <div className={`border rounded-lg p-4 ${className}`}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-medium flex items-center gap-2">
            <FiPackage className="text-gray-500" />
            Order #{order.id}
          </h3>
          <p className="text-sm text-gray-500">
            {format(new Date(order.createdAt), 'MMM dd, yyyy - hh:mm a')}
          </p>
        </div>
        
        <span className={`px-2 py-1 rounded-full text-xs ${statusColors[order.status]}`}>
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      </div>

      <div className="my-3">
        {order.items.map(item => (
          <div key={item.id} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
            <div>
              <p>{item.name}</p>
              <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
            </div>
            <p>Rs. {item.price * item.quantity}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-4">
        <p className="font-medium">Total: Rs. {order.totalAmount}</p>
        
        {showActions && onStatusChange && (
          <div className="flex gap-2">
            {order.status === 'pending' && (
              <button
                onClick={() => onStatusChange(order.id, 'processing')}
                className="flex items-center gap-1 text-xs px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                <FiClock size={12} /> Process
              </button>
            )}
            
            {order.status === 'processing' && (
              <button
                onClick={() => onStatusChange(order.id, 'shipped')}
                className="flex items-center gap-1 text-xs px-2 py-1 bg-purple-500 text-white rounded hover:bg-purple-600"
              >
                <FiTruck size={12} /> Ship
              </button>
            )}
            
            {order.status === 'shipped' && (
              <button
                onClick={() => onStatusChange(order.id, 'delivered')}
                className="flex items-center gap-1 text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                <FiCheckCircle size={12} /> Deliver
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCard;