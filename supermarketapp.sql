CREATE DATABASE IF NOT EXISTS supermarketapp;
USE supermarketapp;

DROP TABLE IF EXISTS products;

CREATE TABLE products (
  productId INT NOT NULL AUTO_INCREMENT,
  productName VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(255),
  PRIMARY KEY (productId)
);

INSERT INTO products (productName, quantity, price, image) VALUES
('Apples', 50, 1.50, 'apples.png'),
('Bananas', 80, 0.90, 'bananas.png'),
('Milk', 30, 3.20, 'milk.png'),
('Bread', 25, 2.40, 'bread.png');
