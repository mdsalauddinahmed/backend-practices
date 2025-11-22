import React, { useEffect, useState } from 'react';
import axios from 'axios';

function InventoryList() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: '',
    supplier: '',
    price: '',
    quantity: '',
    location: '',
    expiryDate: ''
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    axios.get('http://localhost:5000/api/inventory')
      .then(res => setItems(res.data))
      .catch(err => console.error('Error fetching items:', err));
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/inventory', form)
      .then(() => {
        fetchItems();
        setForm({
          name: '',
          sku: '',
          category: '',
          supplier: '',
          price: '',
          quantity: '',
          location: '',
          expiryDate: ''
        });
      })
      .catch(err => console.error('Error adding item:', err));
  };

  const handleDelete = id => {
    axios.delete(`http://localhost:5000/api/inventory/${id}`)
      .then(fetchItems)
      .catch(err => console.error('Error deleting item:', err));
  };

  return (
    <div className="container mt-4">
      <h2>Add Inventory Item</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row">
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="sku"
              value={form.sku}
              onChange={handleChange}
              placeholder="SKU"
              className="form-control"
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="form-control"
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="supplier"
              value={form.supplier}
              onChange={handleChange}
              placeholder="Supplier"
              className="form-control"
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              className="form-control"
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              placeholder="Quantity"
              className="form-control"
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Location"
              className="form-control"
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="date"
              name="expiryDate"
              value={form.expiryDate}
              onChange={handleChange}
              className="form-control"
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary">Add Item</button>
      </form>

      <h2>Inventory Items</h2>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Supplier</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Location</th>
              <th>Expiry Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.sku}</td>
                <td>{item.category}</td>
                <td>{item.supplier}</td>
                <td>${item.price}</td>
                <td>{item.quantity}</td>
                <td>{item.location}</td>
                <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
                <td>
                  <button 
                    onClick={() => handleDelete(item._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InventoryList;
