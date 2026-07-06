CREATE DATABASE IF NOT EXISTS supermarketapp;
USE supermarketapp;

DROP TABLE IF EXISTS products;

CREATE TABLE products (
  productId INT NOT NULL AUTO_INCREMENT,
  productName VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(1000) NOT NULL,
  PRIMARY KEY (productId)
);

INSERT INTO products (productName, quantity, price, image) VALUES
('Apples', 50, 1.50, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=300&q=80'),
('Bananas', 80, 0.90, 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=300&q=80'),
('Milk', 30, 3.20, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80'),
('Bread', 25, 2.40, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80');
