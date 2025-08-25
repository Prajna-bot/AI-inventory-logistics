create database project;
show databases;
use project;
CREATE TABLE users (
    Name VARCHAR(20),
    BusName VARCHAR(20),
    Email VARCHAR(20) PRIMARY KEY,
    Phno VARCHAR(10) UNIQUE,
    Btype VARCHAR(20),
    Password VARCHAR(25)
);
describe users;
select * from users;

CREATE TABLE inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_email VARCHAR(20),
    name VARCHAR(255),
    quantity INT,
    price DECIMAL(10, 2),
    foreign key(user_email) references users(Email)
);

ALTER TABLE inventory
ADD COLUMN min_stock_level INT DEFAULT 10,
ADD COLUMN max_stock_level INT DEFAULT 100;

describe inventory;
select * from inventory;


CREATE TABLE Sales (
    sale_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    quantity_sold INT,
    sale_price DECIMAL(10, 2),
    total_revenue DECIMAL(10, 2),
    sale_date DATE,  
    FOREIGN KEY (product_id) REFERENCES inventory(id)
);
describe sales;
select * from sales;


-- creating trigger for sales
DELIMITER //

CREATE TRIGGER track_sales_after_inventory_update
AFTER UPDATE ON inventory
FOR EACH ROW
BEGIN
    DECLARE total_revenue DECIMAL(10, 2);
    
    -- Check if the quantity has decreased, indicating a sale
    IF NEW.quantity < OLD.quantity THEN
        -- Calculate the total revenue for the sale
        SET total_revenue = (OLD.quantity - NEW.quantity) * OLD.price;
        
        -- Insert a record into the Sales table
        INSERT INTO Sales (product_id, quantity_sold, sale_price, total_revenue, sale_date)
        VALUES (NEW.id, OLD.quantity - NEW.quantity, OLD.price, total_revenue, CURDATE());
    END IF;
END//

DELIMITER ;





