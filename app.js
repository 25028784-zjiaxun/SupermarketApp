const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const referenceImages = {
  apples: 'apples.png',
  bananas: 'bananas.png',
  milk: 'milk.png',
  bread: 'bread.png'
};

const getImageUrl = (image, productName) => {
  const referenceImage = referenceImages[String(productName).toLowerCase()];

  if (referenceImage) {
    return `/images/${referenceImage}`;
  }

  if (!image) {
    return '';
  }

  if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('/')) {
    return image;
  }

  return `/images/${image}`;
};

const addImageUrls = (products) => products.map((product) => ({
  ...product,
  imageUrl: getImageUrl(product.image, product.productName)
}));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'public', 'images'));
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage: storage });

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

    res.render('index', { products: addImageUrls(results) });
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

    const product = results[0];
    res.render('product', { product: product ? addImageUrls([product])[0] : undefined });
  });
});

app.get('/addProduct', (req, res) => {
  res.render('addProduct');
});

app.post('/addProduct', upload.single('image'), (req, res) => {
  const { name, quantity, price } = req.body;
  const image = req.file ? req.file.filename : null;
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

    const product = results[0];
    res.render('editProduct', { product: product ? addImageUrls([product])[0] : undefined });
  });
});

app.post('/editProduct/:id', upload.single('image'), (req, res) => {
  const productId = req.params.id;
  const { name, quantity, price } = req.body;
  let image = req.body.currentImage;

  if (req.file) {
    image = req.file.filename;
  }

  const sql = 'UPDATE products SET productName = ?, quantity = ?, price = ?, image = ? WHERE productId = ?';

  connection.query(sql, [name, quantity, price, image, productId], (error) => {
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
