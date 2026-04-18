const Product = require("../model/Product");

const createProduct = async (req, res) => {
  try {
     const { productName, price, oldPrice, category, isActive, description } =
       req.body;

       console.log(productName , "productName"),
        console.log(price , "price"),
        console.log(oldPrice , "oldPrice"),
        console.log(category , "category"),
        console.log(isActive , "isActive"),
        console.log(description , "description")


    if (!productName || !price || !category || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newProduct = await Product.create({
      productName,
      price,
      oldPrice,
      category,
      isActive,
      description,
    });

    res.status(201).json({
      message: "Product created successfully",
      length: newProduct.length,
      product: newProduct,
    });
  } catch (error) {
    console.log(error,"error")
    res.status(500).json({ message: "Server Error" });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ products });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, price, oldPrice, category, isActive, description } = req.body;

    if (!productName || !price || !category || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { productName, price, oldPrice, category, isActive, description },
      { new: true },
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { createProduct, getProducts, updateProduct, deleteProduct };
