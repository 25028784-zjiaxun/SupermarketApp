const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));

const connection = mysql.createConnection({
  host: 'Localhost',
  user: 'root',
  password: 'RP738964$',
  database: 'supermarketapp'
});

connection.connect((error) => {
  if (error) {
    console.error('Error connecting to MySQL:', error.message);
    return;
  }

  console.log('Connected to MySQL database.');
});

app.get('/', (req, res) => {
  const sql = 'SELECT * FROM products ORDER BY productId';

  connection.query(sql, (error, results) => {
    if (error) {
      console.error('Database query error:', error.message);
      return res.send('Error Retrieving products');
    }

    res.render('index', { products: results });
  });
});

app.get('/product/:id', (req, res) => {
  const productId = req.params.id;
  const sql = 'SELECT * FROM products WHERE productId = ?';

  connection.query(sql, [productId], (error, results) => {
    if (error) {
      console.error('Database query error:', error.message);
      return res.send('Error retrieving product');
    }

    res.render('product', { product: results[0] });
  });
});

app.get('/addProduct', (req, res) => {
  res.render('addProduct');
});

app.post('/addProduct', (req, res) => {
  const { name, quantity, price, image } = req.body;
  const sql = 'INSERT INTO products (productName, quantity, price, image) VALUES (?, ?, ?, ?)';

  connection.query(sql, [name, quantity, price, image], (error) => {
    if (error) {
      console.error('Error adding product:', error.message);
      return res.send('Error adding product');
    }

    res.redirect('/');
  });
});

app.get('/editProduct/:id', (req, res) => {
  const productId = req.params.id;
  const sql = 'SELECT * FROM products WHERE productId = ?';

  connection.query(sql, [productId], (error, results) => {
    if (error) {
      console.error('Database query error:', error.message);
      return res.send('Error retrieving product');
    }

    res.render('editProduct', { product: results[0] });
  });
});

app.post('/editProduct/:id', (req, res) => {
  const productId = req.params.id;
  const { name, quantity, price, image } = req.body;
  const sql = 'UPDATE products SET productName = ?, quantity = ?, price = ?, image = COALESCE(?, image) WHERE productId = ?';

  connection.query(sql, [name, quantity, price, image || null, productId], (error) => {
    if (error) {
      console.error('Error updating product:', error.message);
      return res.send('Error updating product');
    }

    res.redirect('/');
  });
});

app.get('/deleteProduct/:id', (req, res) => {
  const productId = req.params.id;
  const sql = 'DELETE FROM products WHERE productId = ?';

  connection.query(sql, [productId], (error) => {
    if (error) {
      console.error('Error deleting product:', error.message);
      return res.send('Error deleting product');
    }

    res.redirect('/');
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
