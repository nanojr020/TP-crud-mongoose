const Product = require("../models/Product");

// GET all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      success: true,
      data: products,
      message: "Produits récupérés avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des produits",
      error: error.message,
    });
  }
};

// GET product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Produit non trouvé",
      });
    }
    res.status(200).json({
      success: true,
      data: product,
      message: "Produit récupéré avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération du produit",
      error: error.message,
    });
  }
};

// CREATE product
exports.createProduct = async (req, res) => {
  try {
    const { nom, categorie, prix, quantiteStock } = req.body;

    // Validation des champs
    if (
      !nom ||
      !categorie ||
      prix === undefined ||
      quantiteStock === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Tous les champs sont obligatoires",
      });
    }

    if (prix < 0 || quantiteStock < 0) {
      return res.status(400).json({
        success: false,
        message: "Le prix et la quantité doivent être positifs",
      });
    }

    const newProduct = await Product.create({
      nom,
      categorie,
      prix,
      quantiteStock,
    });

    res.status(201).json({
      success: true,
      data: newProduct,
      message: "Produit créé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la création du produit",
      error: error.message,
    });
  }
};

// UPDATE product
exports.updateProduct = async (req, res) => {
  try {
    const { nom, categorie, prix, quantiteStock } = req.body;

    if (prix !== undefined && prix < 0) {
      return res.status(400).json({
        success: false,
        message: "Le prix doit être positif",
      });
    }

    if (quantiteStock !== undefined && quantiteStock < 0) {
      return res.status(400).json({
        success: false,
        message: "La quantité doit être positive",
      });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        nom,
        categorie,
        prix,
        quantiteStock,
      },
      { new: true, runValidators: true },
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Produit non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
      message: "Produit modifié avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la modification du produit",
      error: error.message,
    });
  }
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Produit non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
      message: "Produit supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression du produit",
      error: error.message,
    });
  }
};
