import React, { useState, useEffect } from 'react';
import { ArrowLeft, Package, Clock, CheckCircle, AlertCircle, ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { auth } from '../firebase';
import { formatPrice } from '../utils';

interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  total_amount: number;
  status: string;
  shipping_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_pincode: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  created_at: string;
  paid_at: string;
  order_items: OrderItem[];
}

interface OrderHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

const API_URL = 'http://localhost:5000';

const statusConfig: Record<string, { icon: React.ReactNode; color: string; label: string }> = {
  PAID: { icon: <CheckCircle className="w-4 h-4" />, color: 'text-green-400 bg-green-400/10 border-green-400/30', label: 'Paid' },
  PENDING: { icon: <Clock className="w-4 h-4" />, color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30', label: 'Pending' },
  FAILED: { icon: <AlertCircle className="w-4 h-4" />, color: 'text-red-400 bg-red-400/10 border-red-400/30', label: 'Failed' },
};

const OrderHistory: React.FC<OrderHistoryProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen && user) {
      fetchOrders();
    }
  }, [isOpen, user]);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const idToken = await currentUser.getIdToken();
      const response = await fetch(`${API_URL}/api/orders`, {
        headers: { 'Authorization': `Bearer ${idToken}` },
      });

      const data = await response.json();
      if (response.ok) {
        setOrders(data.orders || []);
      } else {
        setError(data.error || 'Failed to fetch orders');
      }
    } catch {
      setError('Could not connect to server');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black overflow-y-auto animate-fade-in no-scrollbar">
      <div className="max-w-4xl mx-auto py-12 px-6">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <button onClick={onClose} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-white transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
          <div className="text-xl font-black italic">YUME<span className="text-purple-500">CAV</span>_ORDERS</div>
        </header>

        {/* User Info */}
        {user && (
          <div className="mb-10 p-6 bg-neutral-900/50 rounded-2xl border border-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-600/20 rounded-xl border border-purple-500/30 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-500">Logged in as</p>
                <p className="font-bold text-sm">{user.email || user.phoneNumber || 'User'}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-xs font-black uppercase tracking-widest text-neutral-500">Total Orders</p>
                <p className="text-2xl font-black text-purple-500">{orders.length}</p>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 opacity-40">
            <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-xs font-black uppercase tracking-widest">Loading orders...</p>
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-red-400 text-xs font-bold uppercase tracking-wide text-center">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 opacity-40">
            <Package className="w-12 h-12 mb-4 stroke-1" />
            <p className="font-black uppercase tracking-[0.3em] text-xs mb-2">No Orders Yet</p>
            <p className="text-neutral-500 text-xs">Your order history will appear here</p>
            <button onClick={onClose} className="mt-6 text-[10px] text-purple-500 border-b border-purple-500 uppercase font-black tracking-widest pb-1">
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-6 flex items-center gap-2">
              <Package className="w-4 h-4" /> Order History
            </h2>

            {orders.map((order) => {
              const status = statusConfig[order.status] || statusConfig.PENDING;
              const isExpanded = expandedOrder === order.id;

              return (
                <div key={order.id} className="bg-neutral-900/50 rounded-2xl border border-white/5 overflow-hidden hover:border-white/10 transition-colors">
                  {/* Order Header - Clickable */}
                  <button
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                    className="w-full p-6 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`px-3 py-1.5 rounded-lg border flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${status.color}`}>
                        {status.icon}
                        {status.label}
                      </div>
                      <div>
                        <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">
                          {formatDate(order.created_at)}
                        </p>
                        <p className="text-xs font-black mt-0.5">
                          {order.order_items?.length || 0} item{(order.order_items?.length || 0) !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-black tracking-tighter text-purple-500">
                        {formatPrice(order.total_amount)}
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-neutral-500" /> : <ChevronDown className="w-4 h-4 text-neutral-500" />}
                    </div>
                  </button>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="px-6 pb-6 border-t border-white/5 pt-4 space-y-4 animate-fade-in">
                      {/* Order Items */}
                      <div className="space-y-2">
                        {order.order_items?.map((item) => (
                          <div key={item.id} className="flex justify-between items-center text-[10px] font-black uppercase py-2">
                            <span className="text-neutral-400">{item.product_name} × {item.quantity}</span>
                            <span>{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Shipping & Payment Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                        <div>
                          <p className="text-[9px] text-neutral-500 font-black uppercase tracking-widest mb-2">Shipping</p>
                          <p className="text-xs font-bold">{order.shipping_name}</p>
                          <p className="text-[10px] text-neutral-400">{order.shipping_address}</p>
                          <p className="text-[10px] text-neutral-400">PIN: {order.shipping_pincode}</p>
                          <p className="text-[10px] text-neutral-400">{order.shipping_phone}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-neutral-500 font-black uppercase tracking-widest mb-2">Payment</p>
                          <p className="text-[10px] text-neutral-400">Order: {order.razorpay_order_id || '—'}</p>
                          <p className="text-[10px] text-neutral-400">Payment: {order.razorpay_payment_id || '—'}</p>
                          {order.paid_at && (
                            <p className="text-[10px] text-green-400 mt-1">Paid: {formatDate(order.paid_at)}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
