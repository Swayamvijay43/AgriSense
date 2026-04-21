import Product from '../models/Product.js';

export const getAllProducts = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    
    const products = await Product.find(query)
      .populate('sellerId', 'name city')
      .sort({ createdAt: -1 });
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, category, description, image } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ 
        message: 'Please provide name, price, and category' 
      });
    }

    const product = await Product.create({
      name,
      price,
      category,
      description: description || '',
      image: image || '',
      sellerId: req.user._id
    });

    const populatedProduct = await Product.findById(product._id)
      .populate('sellerId', 'name city');

    res.status(201).json(populatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

