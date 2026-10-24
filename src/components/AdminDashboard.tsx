import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory } from '../types';
import { STREETWEAR_PRESETS } from '../utils/streetwearImages';
import {
  X,
  Plus,
  Edit2,
  Trash2,
  Package,
  TrendingUp,
  Inbox,
  RotateCcw,
  CheckCircle2,
  Lock,
  Eye,
  Download,
  Upload,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

const CATEGORIES: ProductCategory[] = [
  'Oversized Tees',
  'Heavyweight Hoodies',
  'Sweatshirts',
  'Cargo & Bottoms',
  'Accessories',
];

const AVAILABLE_SIZES = ['S', 'M', 'L', 'XL', 'XXL'] as const;

export const AdminDashboard: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProductsToDefault,
    orders,
    updateOrderStatus,
    inquiries,
    updateInquiryStatus,
    isAdminOpen,
    setIsAdminOpen,
    showToast,
  } = useStore();

  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default accessible for immediate testing
  const [adminPin, setAdminPin] = useState('');
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'inquiries' | 'analytics'>('products');

  // Modal for Add/Edit product
  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields for Add/Edit
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<Product['category']>('Oversized Tees');
  const [formPrice, setFormPrice] = useState(1499);
  const [formOriginalPrice, setFormOriginalPrice] = useState(2499);
  const [formDescription, setFormDescription] = useState('');
  const [formFabric, setFormFabric] = useState('260 GSM 100% Super-combed French Terry Cotton');
  const [formFit, setFormFit] = useState('Signature Oversized Drop-Shoulder Boxy Cut');
  const [formStock, setFormStock] = useState(25);
  const [formBadge, setFormBadge] = useState('NEW DROP');
  const [formSizes, setFormSizes] = useState<string[]>(['S', 'M', 'L', 'XL']);
  const [formImage, setFormImage] = useState<string>(STREETWEAR_PRESETS[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [formColors, setFormColors] = useState<{ name: string; hex: string }[]>([
    { name: 'Onyx Black', hex: '#09090b' },
    { name: 'Acid Slate', hex: '#27272a' }
  ]);

  // Product delete confirmation modal state
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  if (!isAdminOpen) return null;

  // Open Edit Modal with existing product data
  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormTitle(product.title);
    setFormCategory(product.category);
    setFormPrice(product.price);
    setFormOriginalPrice(product.originalPrice);
    setFormDescription(product.description);
    setFormFabric(product.fabricDetails);
    setFormFit(product.fit);
    setFormStock(product.stock);
    setFormBadge(product.badge || '');
    setFormSizes(product.sizes);
    setFormImage(product.images[0] || STREETWEAR_PRESETS[0].url);
    setCustomImageUrl('');
    setFormColors(product.colors || [{ name: 'Onyx Black', hex: '#09090b' }]);
    setIsEditingModalOpen(true);
  };

  // Open Add Modal with fresh defaults
  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormTitle('');
    setFormCategory('Oversized Tees');
    setFormPrice(1499);
    setFormOriginalPrice(2299);
    setFormDescription('Signature heavyweight streetwear piece designed by Vedanth & Ruthvik.');
    setFormFabric('260 GSM Super-combed French Terry Cotton · Bio-washed');
    setFormFit('Signature Oversized Drop-Shoulder Boxy Cut');
    setFormStock(20);
    setFormBadge('NEW DROP');
    setFormSizes(['S', 'M', 'L', 'XL']);
    setFormImage(STREETWEAR_PRESETS[0].url);
    setCustomImageUrl('');
    setFormColors([
      { name: 'Onyx Black', hex: '#09090b' },
      { name: 'Chalk White', hex: '#f4f4f5' }
    ]);
    setIsEditingModalOpen(true);
  };

  // Save product (Add or Update)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      showToast('Product title is required', 'error');
      return;
    }

    const finalImage = customImageUrl.trim() || formImage;
    const discount = formOriginalPrice > formPrice
      ? Math.round(((formOriginalPrice - formPrice) / formOriginalPrice) * 100)
      : 0;

    if (editingProduct) {
      // Update existing
      updateProduct({
        ...editingProduct,
        title: formTitle.trim(),
        category: formCategory,
        price: Number(formPrice),
        originalPrice: Number(formOriginalPrice),
        discountPercent: discount,
        description: formDescription.trim(),
        fabricDetails: formFabric.trim(),
        fit: formFit.trim(),
        stock: Number(formStock),
        badge: formBadge.trim() || undefined,
        sizes: formSizes as any,
        colors: formColors,
        images: [finalImage, ...editingProduct.images.slice(1)],
      });
    } else {
      // Add new
      addProduct({
        title: formTitle.trim(),
        slug: formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: formCategory,
        price: Number(formPrice),
        originalPrice: Number(formOriginalPrice),
        discountPercent: discount,
        description: formDescription.trim(),
        fabricDetails: formFabric.trim(),
        fit: formFit.trim(),
        stock: Number(formStock),
        badge: formBadge.trim() || undefined,
        sizes: formSizes as any,
        colors: formColors,
        images: [finalImage],
        rating: 5.0,
        reviewsCount: 1,
        isFeatured: true,
        isNewDrop: true,
      });
    }

    setIsEditingModalOpen(false);
  };

  // Toggle size in form
  const handleToggleSize = (size: string) => {
    if (formSizes.includes(size)) {
      if (formSizes.length === 1) {
        showToast('At least one size must be active', 'error');
        return;
      }
      setFormSizes(formSizes.filter((s) => s !== size));
    } else {
      setFormSizes([...formSizes, size]);
    }
  };

  // Export JSON backup
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `vik_clothing_catalog_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Catalog exported as JSON backup', 'success');
  };

  // Analytics Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.paymentStatus === 'paid' ? o.total : 0), 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl bg-[#101014] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[94vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Bar */}
        <div className="p-4 sm:p-6 border-b border-white/5 bg-[#141419] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight">
                  VIK CLOTHING · Studio Admin Portal
                </h2>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                  Live Management
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 font-normal">
                Authorized control for Vedanth &amp; Ruthvik — Add, edit, remove drops and manage orders.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdminOpen(false)}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5"
            aria-label="Close admin dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 bg-[#0d0d10] border-b border-white/5 overflow-x-auto gap-4">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'products'
                  ? 'bg-white text-black font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Products &amp; Inventory ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'bg-white text-black font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Orders ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'inquiries'
                  ? 'bg-white text-black font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Inquiries ({inquiries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'bg-white text-black font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>Sales Overview</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJSON}
              className="text-[11px] font-mono text-zinc-400 hover:text-white px-2.5 py-1 bg-[#18181f] border border-white/10 rounded flex items-center gap-1"
              title="Download products backup JSON"
            >
              <Download className="w-3 h-3" />
              <span>Export</span>
            </button>
            <button
              onClick={resetProductsToDefault}
              className="text-[11px] font-mono text-zinc-400 hover:text-amber-400 px-2.5 py-1 bg-[#18181f] border border-white/10 rounded flex items-center gap-1"
              title="Reset products to initial curated sample drops"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 bg-[#09090b]">
          
          {/* TAB 1: PRODUCTS & INVENTORY */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              {/* Product Controls Strip */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-tight">
                    Live Streetwear Inventory
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Changes take effect immediately across the store and are saved to local persistence.
                  </p>
                </div>
                
                <button
                  onClick={handleOpenAdd}
                  className="px-4 py-2 bg-white hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-wider rounded-md flex items-center gap-1.5 shadow transition-all active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="border border-white/10 rounded-xl overflow-hidden bg-[#121217]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#181820] text-zinc-400 uppercase font-mono tracking-wider border-b border-white/5">
                    <tr>
                      <th className="py-3 px-4">Item</th>
                      <th className="py-3 px-4 hidden md:table-cell">Category</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4 hidden sm:table-cell">Sizes</th>
                      <th className="py-3 px-4">Stock</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {products.map((p) => {
                      const isLowStock = p.stock > 0 && p.stock <= 5;
                      const isOutOfStock = p.stock === 0;

                      return (
                        <tr key={p.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images[0]}
                                alt={p.title}
                                className="w-10 h-12 object-cover rounded bg-[#09090b] border border-white/10 shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <div className="font-bold text-white line-clamp-1">{p.title}</div>
                                <div className="text-[11px] text-zinc-400 font-mono">
                                  {p.badge || p.fabricDetails.split('·')[0]}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-4 hidden md:table-cell text-zinc-400 font-medium">
                            {p.category}
                          </td>

                          <td className="py-3 px-4 font-mono font-bold text-white tabular-nums">
                            ₹{p.price.toLocaleString('en-IN')}
                            {p.originalPrice > p.price && (
                              <span className="block text-[10px] text-zinc-400 line-through">
                                ₹{p.originalPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </td>

                          <td className="py-3 px-4 hidden sm:table-cell font-mono text-zinc-300">
                            {p.sizes.join(', ')}
                          </td>

                          <td className="py-3 px-4 font-mono">
                            {isOutOfStock ? (
                              <span className="text-rose-400 font-bold">0 (Sold Out)</span>
                            ) : isLowStock ? (
                              <span className="text-amber-400 font-bold">{p.stock} (Low)</span>
                            ) : (
                              <span className="text-emerald-400">{p.stock} in stock</span>
                            )}
                          </td>

                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEdit(p)}
                                className="p-1.5 bg-[#1e1e26] hover:bg-white hover:text-black text-zinc-300 rounded border border-white/10 transition-colors"
                                title="Edit product details, price, sizes, images"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => setProductToDelete(p)}
                                className="p-1.5 bg-[#1e1e26] hover:bg-rose-500 hover:text-white text-zinc-400 rounded border border-white/10 transition-colors"
                                title="Remove / delete product"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-tight">
                  Customer Orders ({orders.length})
                </h3>
                <p className="text-xs text-zinc-400">
                  Update status as items move from packing in Bengaluru to Delhivery Air dispatch.
                </p>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs">No orders placed yet.</div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-[#121217] border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-white text-sm">{order.id}</span>
                          <span className="text-zinc-500">·</span>
                          <span className="text-xs font-mono text-zinc-400">{new Date(order.placedAt).toLocaleDateString()}</span>
                          <span className="text-zinc-500">·</span>
                          <span className="text-xs font-bold text-emerald-400 font-mono">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="text-xs text-zinc-300">
                          <strong>Customer:</strong> {order.customer.fullName} ({order.customer.phone})
                        </div>
                        <div className="text-xs text-zinc-400">
                          <strong>Delivery:</strong> {order.customer.street}, {order.customer.city}, {order.customer.pinCode}
                        </div>
                        <div className="text-xs text-zinc-400 font-mono">
                          <strong>Delhivery AWB:</strong> {order.trackingNumber} ({order.courierPartner})
                        </div>

                        {/* Items preview */}
                        <div className="pt-2 flex flex-wrap gap-2">
                          {order.items.map((item, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 px-2 py-1 bg-[#1a1a22] border border-white/5 rounded text-[11px] text-zinc-300"
                            >
                              <span>{item.quantity}x</span>
                              <strong className="text-white">{item.product.title}</strong>
                              <span className="text-zinc-500 font-mono">({item.selectedSize})</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Status Update Dropdown */}
                      <div className="flex flex-col sm:items-end justify-between gap-2 shrink-0">
                        <div className="text-left sm:text-right">
                          <span className="text-[10px] uppercase font-mono text-zinc-500 block">Status</span>
                          <select
                            value={order.orderStatus}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                            className="bg-[#1a1a24] border border-white/10 text-white font-mono text-xs font-bold rounded px-2.5 py-1.5 focus:outline-none focus:border-white/30 uppercase mt-1"
                          >
                            <option value="placed">Placed</option>
                            <option value="processing">Processing</option>
                            <option value="packed">Packed</option>
                            <option value="shipped">Shipped (In Transit)</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                        <span className="text-[11px] text-zinc-400 font-mono">
                          Payment: {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="pb-3 border-b border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-tight">
                  Customer &amp; Wholesale Inquiries ({inquiries.length})
                </h3>
              </div>

              {inquiries.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs">No inquiries received yet.</div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-[#121217] border border-white/10 rounded-xl p-4 sm:p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-xs">{inq.name}</span>
                          <span className="text-zinc-500">·</span>
                          <span className="text-xs text-zinc-400 font-mono">{inq.email}</span>
                          <span className="text-zinc-500">·</span>
                          <span className="text-xs text-zinc-400 font-mono">{inq.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase ${
                              inq.status === 'unread'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {inq.status}
                          </span>
                          <button
                            onClick={() =>
                              updateInquiryStatus(
                                inq.id,
                                inq.status === 'unread' ? 'resolved' : 'unread'
                              )
                            }
                            className="text-xs text-zinc-400 hover:text-white underline"
                          >
                            Toggle Status
                          </button>
                        </div>
                      </div>

                      <div className="text-xs font-semibold text-zinc-200">
                        Subject: {inq.subject}
                      </div>

                      <p className="text-xs text-zinc-400 bg-[#09090b] p-3 rounded-lg border border-white/5 leading-relaxed font-normal">
                        "{inq.message}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#121217] border border-white/10 rounded-xl p-4">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">Total Revenue</div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="bg-[#121217] border border-white/10 rounded-xl p-4">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">Total Orders</div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                    {totalOrdersCount}
                  </div>
                </div>

                <div className="bg-[#121217] border border-white/10 rounded-xl p-4">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">Average Order Value</div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                    ₹{avgOrderValue.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="bg-[#121217] border border-white/10 rounded-xl p-4">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase">Live Stock Units</div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                    {totalStockUnits}
                  </div>
                </div>
              </div>

              {/* Performance breakdown */}
              <div className="bg-[#121217] border border-white/10 rounded-xl p-5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                  Top Performing Drops by Catalog Visibility
                </h4>
                <div className="space-y-3">
                  {products.slice(0, 5).map((p, idx) => (
                    <div key={p.id} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-zinc-500 w-4">0{idx + 1}</span>
                        <span className="font-semibold text-white">{p.title}</span>
                      </div>
                      <div className="flex items-center gap-4 font-mono">
                        <span className="text-zinc-400">{p.stock} left</span>
                        <span className="text-emerald-400 font-bold">₹{p.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isEditingModalOpen && (
        <div className="fixed inset-0 z-60 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
          <div
            className="relative w-full max-w-2xl bg-[#141419] border border-white/15 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-tight">
                {editingProduct ? `Edit: ${editingProduct.title}` : 'Add New Streetwear Drop'}
              </h3>
              <button
                onClick={() => setIsEditingModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveProduct} className="overflow-y-auto p-4 sm:p-6 space-y-4 text-xs">
              {/* Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. VIK 'ARCHIVE' Heavy Oversized Tee"
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-white/30"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Selling Price (₹ INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 font-mono text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Original Price (₹ Strike) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formOriginalPrice}
                    onChange={(e) => setFormOriginalPrice(Number(e.target.value))}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 font-mono text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Inventory Stock Count *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 font-mono text-white focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              {/* Tag / Badge */}
              <div>
                <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                  Tag / Badge Label (Optional)
                </label>
                <input
                  type="text"
                  value={formBadge}
                  onChange={(e) => setFormBadge(e.target.value)}
                  placeholder="e.g. BESTSELLER, NEW DROP, 260 GSM, LIMITED 100 PCS"
                  className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 font-mono"
                />
              </div>

              {/* Sizes Available */}
              <div>
                <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                  Available Sizes
                </label>
                <div className="flex gap-2">
                  {AVAILABLE_SIZES.map((sz) => {
                    const active = formSizes.includes(sz);
                    return (
                      <button
                        type="button"
                        key={sz}
                        onClick={() => handleToggleSize(sz)}
                        className={`px-3 py-1.5 font-mono font-bold rounded border transition-colors ${
                          active
                            ? 'bg-white text-black border-white'
                            : 'bg-[#181820] text-zinc-400 border-white/10 hover:border-white/30'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visual Asset Selection */}
              <div>
                <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                  Product Image (Select Curated Preset or Enter Custom URL)
                </label>
                
                {/* Presets Grid */}
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {STREETWEAR_PRESETS.map((preset, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => {
                        setFormImage(preset.url);
                        setCustomImageUrl('');
                      }}
                      className={`relative aspect-[4/5] rounded-lg overflow-hidden border-2 bg-black transition-all ${
                        formImage === preset.url && !customImageUrl
                          ? 'border-white scale-102 ring-2 ring-white/20'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>

                <div className="mt-2">
                  <input
                    type="url"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    placeholder="Or paste external / uploaded image URL (https://...)"
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 font-mono"
                  />
                </div>
              </div>

              {/* Fabric & Fit */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Fabric &amp; GSM Specs
                  </label>
                  <input
                    type="text"
                    value={formFabric}
                    onChange={(e) => setFormFabric(e.target.value)}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                    Fit &amp; Silhouette
                  </label>
                  <input
                    type="text"
                    value={formFit}
                    onChange={(e) => setFormFit(e.target.value)}
                    className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] uppercase font-semibold text-zinc-400 mb-1">
                  Product Description
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full bg-[#181820] border border-white/10 rounded px-3 py-2 text-white focus:outline-none focus:border-white/30 leading-relaxed font-normal"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingModalOpen(false)}
                  className="px-4 py-2 bg-transparent text-zinc-400 hover:text-white uppercase font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-white text-black font-bold uppercase tracking-wider rounded-md hover:bg-zinc-200 transition-colors"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {productToDelete && (
        <div className="fixed inset-0 z-70 bg-black/90 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#16161c] border border-white/15 rounded-xl p-5 text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
            <div>
              <h4 className="text-sm font-bold text-white uppercase">
                Remove Product from Store?
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                Are you sure you want to remove <strong className="text-white">"{productToDelete.title}"</strong>? This will remove it from the catalog immediately.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2 bg-[#22222a] text-zinc-300 text-xs font-semibold uppercase rounded hover:bg-[#2c2c36]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProduct(productToDelete.id);
                  setProductToDelete(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase rounded shadow"
              >
                Yes, Delete Drop
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
