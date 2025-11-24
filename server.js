// server.js
import express from 'express';
console.log(">>> ESTE ES EL SERVER CORRECTO <<<");
import cors from 'cors';
import bcrypt from 'bcryptjs';
import session from 'express-session';
import { connection } from './db.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));  // ACA, en Server JS ?=?=

app.use(
  session({
    secret: 'clave-secreta',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
  })
);

// Registro
app.post('/api/registro', (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) return res.status(400).json({ mensaje: 'Faltan datos' });

  connection.query('SELECT id FROM usuarios WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).json({ mensaje: 'Error en DB' });
    if (results.length > 0) return res.json({ mensaje: 'El email ya está registrado.' });

    const hash = bcrypt.hashSync(password, 10);
    connection.query('INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)', [nombre, email, hash], (err) => {
      if (err) return res.status(500).json({ mensaje: 'Error guardando usuario' });
      res.json({ mensaje: 'Usuario registrado correctamente.' });
    });
  });
});

// Login
app.post('/api/login', (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) return res.status(400).json({ ok: false, mensaje: 'Faltan datos' });

  connection.query('SELECT * FROM usuarios WHERE email = ? OR nombre = ?', [usuario, usuario], (err, results) => {
    if (err) return res.status(500).json({ ok: false, mensaje: 'Error en DB' });
    if (results.length === 0) return res.json({ ok: false, mensaje: 'Usuario no encontrado.' });

    const usr = results[0];
    if (!bcrypt.compareSync(password, usr.password)) return res.json({ ok: false, mensaje: 'Contraseña incorrecta.' });

    req.session.usuario = usr.nombre;
    req.session.usuarioId = usr.id;
    res.json({ ok: true, usuario: usr.nombre });
  });
});

// usuario actual
app.get('/api/usuarioActual', (req, res) => {
  if (!req.session.usuarioId) return res.json({ ok: false });
  res.json({ ok: true, usuario: req.session.usuario });
});
/*
// ===============================
// CARRITO - AGREGAR PRODUCTO
// ===============================
app.post("/api/carrito/agregar", (req, res) => {
  const { productoId, cantidad } = req.body;
  const user = req.session.usuario;

  if (!user) {
    return res.status(401).json({ mensaje: "Debes iniciar sesión" });
  }

  // 1. Buscar ID del usuario
  connection.query(
    "SELECT id FROM usuarios WHERE nombre = ?",
    [user],
    (err, userResult) => {
      if (err) return res.status(500).json({ mensaje: "Error interno" });

      const usuarioId = userResult[0].id;

      // 2. Buscar si el usuario ya tiene un carrito
      connection.query(
        "SELECT id FROM carrito WHERE usuario_id = ?",
        [usuarioId],
        (err, results) => {
          if (err) return res.status(500).json({ mensaje: "Error interno" });

          let carritoId;

          // 🔹 Si NO existe carrito → crearlo
          if (results.length === 0) {
            connection.query(
              "INSERT INTO carrito (usuario_id) VALUES (?)",
              [usuarioId],
              (err, insertResult) => {
                if (err)
                  return res.status(500).json({ mensaje: "Error creando carrito" });

                carritoId = insertResult.insertId;

                agregarProducto(carritoId);
              }
            );
          } else {
            carritoId = results[0].id;
            agregarProducto(carritoId);
          }

          // 3. Función para agregar el producto al carrito
// 3. Función para agregar el producto al carrito
          function agregarProducto(carritoId) {
            connection.query(
              "INSERT INTO carrito_items (carrito_id, producto_id, cantidad) VALUES (?, ?, ?)",
              [carritoId, productoId, cantidad],
              (err) => {
                if (err)
                  return res.status(500).json({ mensaje: "Erfdgdfgsdfgdfsdfsdndo al carrito" });

                res.json({ mensaje: "Prorrectamente" });
              }
            );
          }
        }
      );
    }
  );
});
*/
// Obtener productos
app.get('/api/productos', (req, res) => {
  connection.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json([]);
    res.json(results);
  });
});

// Agregar al carrito
app.post('/api/carrito/agregar', (req, res) => {
  const usuarioId = req.session.usuarioId;
  const { productoId } = req.body;
  if (!usuarioId) return res.json({ ok: false, mensaje: 'Debes iniciar sesión' });

  connection.query('SELECT id FROM carrito WHERE usuario_id = ?', [usuarioId], (err, results) => {
    if (err) return res.status(500).json({ ok: false });
    const carritoId = results[0].id;

    connection.query('SELECT * FROM carrito_items WHERE carrito_id = ? AND producto_id = ?', [carritoId, productoId], (err, items) => {
      if (err) return res.status(500).json({ ok: false });

      if (items.length > 0) {
        connection.query('UPDATE carrito_items SET cantidad = cantidad + 1 WHERE id = ?', [items[0].id]);
        return res.json({ ok: true });
      }

      connection.query(
  'INSERT INTO carrito_items (carrito_id, producto_id, cantidad) VALUES (?, ?, 1)',
  [carritoId, productoId],
  (err) => {
    if (err) return res.status(500).json({ ok: false });
    res.json({ ok: true });
    });
  });
});
});

// Obtener carrito (modo agrupado)
app.get('/api/carrito', (req, res) => {
  const usuarioId = req.session.usuarioId;
  if (!usuarioId) return res.json([]);

  connection.query(
    `SELECT 
        productos.id,
        productos.nombre,
        productos.precio,
        productos.imagen,
        productos.stock,
        SUM(carrito_items.cantidad) AS cantidad
     FROM carrito
     JOIN carrito_items ON carrito.id = carrito_items.carrito_id
     JOIN productos ON productos.id = carrito_items.producto_id
     WHERE carrito.usuario_id = ?
     GROUP BY productos.id, productos.nombre, productos.precio, productos.imagen`,
    [usuarioId],
    (err, results) => {
      if (err) return res.status(500).json([]);
      console.log("resultados QUERRY:" + results);
      res.json(results);
    }
  );
});

// Eliminar item del carrito
app.post('/api/carrito/eliminar', (req, res) => {
  const usuarioId = req.session.usuarioId;
  const { productoId } = req.body;
  if (!usuarioId) return res.json({ ok: false });

  connection.query('SELECT id FROM carrito WHERE usuario_id = ?', [usuarioId], (err, results) => {
    const carritoId = results[0].id;
    connection.query('DELETE FROM carrito_items WHERE carrito_id = ? AND producto_id = ?', [carritoId, productoId], (err) => {
      if (err) return res.status(500).json({ ok: false });
      res.json({ ok: true });
    });
  });
});

app.post('/api/carrito/aumentar', (req, res) => {
  const usuarioId = req.session.usuarioId;
  const { productoId } = req.body;

  if (!usuarioId)
    return res.json({ ok: false, mensaje: 'Debes iniciar sesión' });

  // Aumentar +1 la cantidad del ítem existente
  const sql = `
    UPDATE carrito_items
    SET cantidad = cantidad + 1
    WHERE carrito_id = (SELECT id FROM carrito WHERE usuario_id = ?)
      AND producto_id = ?
  `;

  connection.query(sql, [usuarioId, productoId], (err) => {
    if (err) return res.status(500).json({ ok: false });
    res.json({ ok: true });
  });
});

app.post('/api/carrito/reducir', (req, res) => {
  const usuarioId = req.session.usuarioId;
  const { productoId } = req.body;

  if (!usuarioId)
    return res.json({ ok: false, mensaje: 'Debes iniciar sesión' });

  // Reducir cantidad sin permitir negativos
  const sql = `
    UPDATE carrito_items
    SET cantidad = cantidad - 1
    WHERE carrito_id = (SELECT id FROM carrito WHERE usuario_id = ?)
      AND producto_id = ?
      AND cantidad > 1
  `;

  connection.query(sql, [usuarioId, productoId], (err) => {
    if (err) return res.status(500).json({ ok: false });
    res.json({ ok: true });
  });
});


//Buscar producto

app.get('/resultados', (req, res) => {
  const texto = req.query.texto;

  console.log("Texto recibido:", texto);

  const sql = "SELECT * FROM productos WHERE nombre LIKE ?";
  connection.query(sql, [`%${texto}%`], (err, results) => {
    if (err) {
      return res.send("Error en la base de datos: " + err.message);
    }

    // Genera un HTML simple con la lista de productos
    let html = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Resultados de búsqueda</title>
        <link rel="stylesheet" href="/css/style.css">
      </head>
      <body>
        <h2>Resultados de la búsqueda para "${texto}":</h2>
    `;

    if (results.length === 0) {
      html += `<p>No se encontraron productos.</p>`;
    } else {
      results.forEach(producto => {
        html += `
          <div class="producto">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <strong>${producto.nombre}</strong> - $${producto.precio}
          </div>
        `;
      });
    }

    html += `
      </body>
      </html>
    `;

    res.send(html);
  });
});

// Logout
app.get('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

const PORT = 3060;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));



/*

CREATE TABLE `carrito_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `carrito_id` int(11) DEFAULT NULL,
  `producto_id` int(11) DEFAULT NULL,
  `cantidad` int(11) DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `carrito_id` (`carrito_id`,`producto_id`)
) ENGINE=InnoDB AUTO_INCREMENT=97 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci
*/
