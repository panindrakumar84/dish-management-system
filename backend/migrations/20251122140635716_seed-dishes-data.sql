-- Up Migration
INSERT INTO dishes (name, image_url, is_published) VALUES
('Jeera Rice', 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/jeera-rice.jpg', true),
('Paneer Tikka', 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/paneer-tikka.jpg', true),
('Rabdi', 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/rabdi.jpg', true),
('Chicken Biryani', 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/chicken-biryani.jpg', true),
('Alfredo Pasta', 'https://nosh-assignment.s3.ap-south-1.amazonaws.com/alfredo-pasta.jpg', true);

-- Down Migration
DELETE FROM dishes WHERE id IN (1, 2, 3, 4, 5);
