USE ecommerce;

INSERT INTO products (name, price, imageUrl, description) VALUES
('Sleek Smartwatch', 199.99, 'https://', 'A modern smartwatch with fitness tracking and notifications'),
('Wireless Earbuds', 79.99, 'https://', 'Compact wireless earbuds with noise isolation and long battery life'),
('Portable Power Bank', 49.99, 'https://', 'High-capacity portable power bank for charging devices on the go'),
('HD Action Camera', 129.99, 'https://', 'Durable HD action camera for outdoor and adventure recording');

INSERT INTO marketing_preferences (id, preference) VALUES
(1, 'Email Marketing'),  -- Email Marketing
(2, 'SMS Marketing');    -- SMS Marketing
