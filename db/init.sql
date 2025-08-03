CREATE TABLE IF NOT EXISTS reference (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  url TEXT,
  pdf_link TEXT
);

INSERT INTO reference (title, url, pdf_link) VALUES
(
  'Classification and Detection of Corn Leaf Disease using ResNet 18 Transfer Learning Model',
  'https://ieeexplore.ieee.org/document/10192642',
  'https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10192642'
);
