const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDatabase, getDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files

// Initialize database
initDatabase();

// ==================== PRODUCTS API ====================
app.get('/api/products', async (req, res) => {
  try {
    const db = getDatabase();
    const products = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM products ORDER BY id DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const db = getDatabase();
    const product = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, barcode, category, costPrice, sellingPrice, stock, reorderLevel, supplier } = req.body;
    const db = getDatabase();
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO products (name, barcode, category, costPrice, sellingPrice, stock, reorderLevel, supplier) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [name, barcode, category, costPrice, sellingPrice, stock, reorderLevel, supplier],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
    res.status(201).json({ id: result.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { name, barcode, category, costPrice, sellingPrice, stock, reorderLevel, supplier } = req.body;
    const db = getDatabase();
    await new Promise((resolve, reject) => {
      db.run(
        'UPDATE products SET name = ?, barcode = ?, category = ?, costPrice = ?, sellingPrice = ?, stock = ?, reorderLevel = ?, supplier = ? WHERE id = ?',
        [name, barcode, category, costPrice, sellingPrice, stock, reorderLevel, supplier, req.params.id],
        function(err) {
          if (err) reject(err);
          else resolve();
        }
      );
    });
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const db = getDatabase();
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== SALES API ====================
app.get('/api/sales', async (req, res) => {
  try {
    const db = getDatabase();
    const sales = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM sales ORDER BY date DESC, time DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    
    // Get item details for each sale
    for (let sale of sales) {
      const items = await new Promise((resolve, reject) => {
        db.all('SELECT * FROM sale_items WHERE sale_id = ?', [sale.id], (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
      sale.itemDetails = items;
    }
    
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/sales', async (req, res) => {
  try {
    const { date, time, items, total, profit, customer, paymentMethod, cashier, itemDetails } = req.body;
    const db = getDatabase();
    
    // Insert sale
    const saleResult = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO sales (date, time, items, total, profit, customer, paymentMethod, cashier) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [date, time, items, total, profit, customer, paymentMethod, cashier],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
    
    // Insert sale items
    if (itemDetails && itemDetails.length > 0) {
      for (const item of itemDetails) {
        await new Promise((resolve, reject) => {
          db.run(
            'INSERT INTO sale_items (sale_id, product_id, product_name, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?, ?)',
            [saleResult.id, item.id, item.name, item.quantity, item.sellingPrice, item.sellingPrice * item.quantity],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
    }
    
    // Update product stock
    for (const item of itemDetails) {
      await new Promise((resolve, reject) => {
        db.run('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.id], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    }
    
    res.status(201).json({ id: saleResult.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CUSTOMERS API ====================
app.get('/api/customers', async (req, res) => {
  try {
    const db = getDatabase();
    const customers = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM customers ORDER BY id DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/customers', async (req, res) => {
  try {
    const { name, phone, email, points, totalSpent } = req.body;
    const db = getDatabase();
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO customers (name, phone, email, points, totalSpent) VALUES (?, ?, ?, ?, ?)',
        [name, phone, email, points || 0, totalSpent || 0],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
    res.status(201).json({ id: result.id, ...req.body, points: points || 0, totalSpent: totalSpent || 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/customers/:id', async (req, res) => {
  try {
    const { name, phone, email, points, totalSpent } = req.body;
    const db = getDatabase();
    await new Promise((resolve, reject) => {
      db.run(
        'UPDATE customers SET name = ?, phone = ?, email = ?, points = ?, totalSpent = ? WHERE id = ?',
        [name, phone, email, points, totalSpent, req.params.id],
        (err) => {
          if (err) reject(err);
          else resolve();
        }
      );
    });
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  try {
    const db = getDatabase();
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM customers WHERE id = ?', [req.params.id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    res.json({ message: 'Customer deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== SUPPLIERS API ====================
app.get('/api/suppliers', async (req, res) => {
  try {
    const db = getDatabase();
    const suppliers = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM suppliers ORDER BY id DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/suppliers', async (req, res) => {
  try {
    const { name, contact, email, products } = req.body;
    const db = getDatabase();
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO suppliers (name, contact, email, products) VALUES (?, ?, ?, ?)',
        [name, contact, email, products || 0],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID });
        }
      );
    });
    res.status(201).json({ id: result.id, ...req.body, products: products || 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== DASHBOARD STATS API ====================
app.get('/api/stats', async (req, res) => {
  try {
    const db = getDatabase();
    const today = new Date().toISOString().split('T')[0];
    
    // Today's sales
    const todaySales = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM sales WHERE date = ?', [today], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    
    const todayRevenue = todaySales.reduce((sum, s) => sum + (s.total || 0), 0);
    const todayProfit = todaySales.reduce((sum, s) => sum + (s.profit || 0), 0);
    
    // Low stock items
    const lowStockItems = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM products WHERE stock <= reorderLevel', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    
    // Total inventory value
    const allProducts = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM products', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    const totalInventoryValue = allProducts.reduce((sum, p) => sum + (p.sellingPrice * p.stock), 0);
    
    res.json({
      todayRevenue,
      todayProfit,
      todaySales: todaySales.length,
      lowStockItems: lowStockItems.length,
      totalInventoryValue
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get local IP address for network access
const os = require('os');
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const LOCAL_IP = getLocalIP();

// Start server - listen on all network interfaces (0.0.0.0)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Database initialized and ready`);
  console.log(`\n🌐 Network Access:`);
  console.log(`   Local:    http://localhost:${PORT}`);
  console.log(`   Network:  http://${LOCAL_IP}:${PORT}`);
  console.log(`\n💡 Other devices on your network can access:`);
  console.log(`   http://${LOCAL_IP}:${PORT}/app.html`);
  console.log(`\n⚠️  Make sure your firewall allows connections on port ${PORT}`);
});

