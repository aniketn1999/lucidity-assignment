import React, { useEffect, useState } from "react";
import {
  ShoppingCart,
  DollarSign,
  PackageX,
  LayoutGrid,
  Pencil,
  Eye,
  Trash2,
  Menu,
} from "lucide-react";
import { fetchWarehouseItems } from "./MockAPI";
import EditModal from "./EditModal";

const InventoryPanel = () => {
  const [isAdmin, setIsAdmin] = useState(true);
  const isUserView = !isAdmin;

  // modal states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editForm, setEditForm] = useState({
    category: "",
    price: "",
    quantity: "",
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // derived stats
  const totalVal = products.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const unavailableItems = products.filter((item) => !item.available);
  const NoOfCategory = new Set(products.map((item) => item.category));

  // handlers
  const handleDelete = (id) => {
    if (!isAdmin) return;
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDisable = (id) => {
    if (!isAdmin) return;
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, available: false } : item
      )
    );
  };

  const openEditModal = (product) => {
    if (!isAdmin || !product.available) return;

    setSelectedProduct(product);
    setEditForm({
      category: product.category,
      price: product.price,
      quantity: product.quantity,
    });
    setIsEditOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = () => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === selectedProduct.id
          ? {
              ...item,
              category: editForm.category,
              price: Number(editForm.price),
              quantity: Number(editForm.quantity),
            }
          : item
      )
    );

    setIsEditOpen(false);
    setSelectedProduct(null);
  };

  // fetch mock API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchWarehouseItems();
        setProducts(data);
      } catch (err) {
        setError("Failed to load inventory data");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#16171a] text-white p-4 md:p-8 font-sans">
      {/* Top Navigation */}
      <div className="flex justify-between md:justify-end items-center mb-8 gap-4">
        <Menu className="md:hidden w-6 h-6 text-gray-400" />

        <div className="flex items-center gap-2 text-xs md:text-sm">
          <span className="text-gray-400">admin</span>
          <div
            className="w-10 h-5 bg-gray-600 rounded-full relative cursor-pointer"
            onClick={() => setIsAdmin((prev) => !prev)}
          >
            <div
              className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${
                isAdmin ? "left-1" : "right-1"
              }`}
            />
          </div>
          <span className="text-gray-400">user</span>
        </div>
      </div>

      <h1 className="text-3xl md:text-4xl font-semibold mb-8">
        Inventory stats
      </h1>

      {/* Loading / Error */}
      {loading && <p className="text-gray-400 mb-4">Loading inventory...</p>}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Stats */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            icon={<ShoppingCart />}
            title="Total product"
            value={products.length}
          />
          <StatCard
            icon={<DollarSign />}
            title="Total store value"
            value={totalVal}
          />
          <StatCard
            icon={<PackageX />}
            title="Out of stocks"
            value={unavailableItems.length}
          />
          <StatCard
            icon={<LayoutGrid />}
            title="No of Category"
            value={NoOfCategory.size}
          />
        </div>
      )}

      {/* Table */}
      <div className="bg-[#212327] rounded-lg border border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-gray-700">
                {["Name", "Category", "Price", "Quantity", "Value", "Action"].map(
                  (h) => (
                    <th key={h} className="p-4 text-[#cddc39] text-xs uppercase">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {products.map((item) => (
                <tr
                  key={item.id}
                  className={`border-b border-gray-800 ${
                    !item.available
                      ? "opacity-40"
                      : "hover:bg-gray-800/30"
                  }`}
                >
                  <td className="p-4">{item.name}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4">${item.price}</td>
                  <td className="p-4">{item.quantity}</td>
                  <td className="p-4">${item.price * item.quantity}</td>

                  <td className="p-4">
                    <div className="flex gap-4">
                      <Pencil
                        onClick={() => openEditModal(item)}
                        className={`w-4 h-4 ${
                          !item.available || isUserView
                            ? "text-gray-500 cursor-not-allowed"
                            : "text-green-500 cursor-pointer"
                        }`}
                      />

                      <Eye
                        onClick={() =>
                          !isUserView && item.available && handleDisable(item.id)
                        }
                        className={`w-4 h-4 ${
                          !item.available || isUserView
                            ? "text-gray-500 cursor-not-allowed"
                            : "text-purple-400 cursor-pointer"
                        }`}
                      />

                      <Trash2
                        onClick={() => !isUserView && handleDelete(item.id)}
                        className={`w-4 h-4 ${
                          isUserView
                            ? "text-gray-500 cursor-not-allowed"
                            : "text-red-500 cursor-pointer"
                        }`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditOpen && (
        <EditModal
          product={selectedProduct}
          formData={editForm}
          onChange={handleFormChange}
          onClose={() => setIsEditOpen(false)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
};

const StatCard = ({ icon, title, value }) => (
  <div className="bg-[#1e2d1e] p-5 rounded-xl flex gap-4 border border-white/5">
    <div className="opacity-70">{icon}</div>
    <div>
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

export default InventoryPanel;
