// server.js
require('dotenv').config();        
const express  = require('express');
const mongoose = require('./db');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const cors     = require('cors');
const User     = require('./models/User');
const Order = require('./models/Order');
const Inventory = require('./models/Inventory');


const JWT_SECRET = process.env.JWT_SECRET;


const app = express();
app.use(cors(), express.json());

// Registro
app.post('/api/register', async (req,res) => {
  const { fullName, contact, password } = req.body;
  const hash = await bcrypt.hash(password,10);
  const user = await User.create({ fullName, contact, password: hash });
  res.status(201).json({ id: user._id });
});

// Login
app.post('/api/login', async (req,res) => {
  const { contact, password } = req.body;
  const user = await User.findOne({ contact });
  if (!user) return res.status(401).json({ error:'Usuario no existe' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok)   return res.status(401).json({ error:'Contraseña incorrecta' });
  const token = jwt.sign(
    { id: user._id, role: user.role, name: user.fullName, contact: user.contact },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );
  res.json({ token, user:{ id:user._id, contact:user.contact, name:user.fullName } });
});


// Login admin (hardcode para muestra)
app.post('/api/admin/login', (req, res) => {
  const { userId, password } = req.body;
  if (userId==='admin' && password==='admin123') {
    const token = jwt.sign({ id:'admin', role:'admin', name:'Administrador' },
                            process.env.JWT_SECRET, { expiresIn:'2h' });
    return res.json({ token });
  }
  res.status(401).json({ error:'Credenciales admin inválidas' });
});

// Middleware auth
function auth(requiredRole) {
  return (req, res, next) => {
    // 1) Token ausente
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Token ausente' });
    }

    // 2) Extraer “Bearer <token>”
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ error: 'Formato de token inválido' });
    }
    const token = parts[1];

    try {
      // 3) Verificar firma y expiración
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;  // guardamos { id, role, ... }

      // 4) Si pido rol específico y no coincide, bloqueo
      if (requiredRole && payload.role !== requiredRole) {
        return res.status(403).json({ error: 'No autorizado' });
      }

      // 5) Todo OK
      next();
    } catch (err) {
      // Puede ser token expirado o firma inválida
      return res.status(401).json({ error: 'Token inválido o expirado' });
    }
  };
}



// Perfil propio
app.get('/api/me', auth(), (req, res) => {
  res.json(req.user);
});

// Listar usuarios (solo admin)
app.get('/api/users', auth('admin'), async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

app.listen(process.env.PORT, ()=> console.log(`🚀 API en :${process.env.PORT}`));

// Crear orden (solo usuario logueado)
app.post('/api/orders', async (req, res) => {
  try {
    const { 
      userName,
       userContact,
       items,
       total,
       address,
       message,
      payment 
    } = req.body;

    const order = await Order.create({
      userName,
      userContact,
      items,
       total,
      address,
       message,
       payment
    });
    return res.status(201).json({ orderId: order._id });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
});



// Listar inventario (solo admin)
app.get(
  '/api/inventory',
  async (req, res) => {
    const items = await Inventory.find();
    res.json(items);
  }
);

// Crear producto (solo admin)
app.post(
  '/api/inventory',
  async (req, res) => {
    try {
      // Generar SKU incremental
      const count = await Inventory.countDocuments();
      const sku   = String(count + 1).padStart(3, '0');

      const item = await Inventory.create({
        sku,
        name:    req.body.name,
        stock:   req.body.stock,
        reorder: req.body.reorder,
        price:   req.body.price
      });
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

// Actualizar producto (solo admin)
app.put(
  '/api/inventory/:sku',
  async (req, res) => {
    const updated = await Inventory.findOneAndUpdate(
      { sku: req.params.sku },
      req.body,
      { new: true }
    );
    res.json(updated);
  }
);

// Eliminar producto (solo admin)
app.delete(
  '/api/inventory/:sku',
  async (req, res) => {
    await Inventory.findOneAndDelete({ sku: req.params.sku });
    res.sendStatus(204);
  }
);
