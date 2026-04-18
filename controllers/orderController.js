const Order = require("../models/Order");
const Product = require("../models/Product");
const Client = require("../models/Client");


// GET all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("client", "nomComplet email telephone")
      .populate("produits.produit", "nom prix");

    res.status(200).json({
      success: true,
      data: orders,
      message: "Commandes récupérées avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des commandes",
      error: error.message,
    });
  }
};

// GET order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("client", "nomComplet email telephone")
      .populate("produits.produit", "nom prix");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Commande non trouvée",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
      message: "Commande récupérée avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de la commande",
      error: error.message,
    });
  }
};

// CREATE order
exports.createOrder = async (req, res) => {
  try {
    const { clientId, produits } = req.body;

    // Validation des champs
    if (
      !clientId ||
      !produits ||
      !Array.isArray(produits) ||
      produits.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Client ID et liste de produits sont obligatoires",
      });
    }

    // Vérifier que le client existe
    const client = await Client.findById(clientId);
    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client non trouvé",
      });
    }

    // Vérifier les produits et calculer le montant total
    let montantTotal = 0;
    const produitsCommande = [];

    for (const item of produits) {
      const product = await Product.findById(item.produitId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Produit avec l'ID ${item.produitId} non trouvé`,
        });
      }

      if (item.quantite <= 0) {
        return res.status(400).json({
          success: false,
          message: "La quantité doit être supérieure à 0",
        });
      }

      if (product.quantiteStock < item.quantite) {
        return res.status(400).json({
          success: false,
          message: `Stock insuffisant pour le produit ${product.nom}`,
        });
      }

      const sousTotal = product.prix * item.quantite;
      montantTotal += sousTotal;

      produitsCommande.push({
        produit: product._id,
        quantite: item.quantite,
        prixUnitaire: product.prix,
      });

      // Diminuer le stock du produit
      product.quantiteStock -= item.quantite;
      await product.save();
    }

    const newOrder = await Order.create({
      client: clientId,
      produits: produitsCommande,
      montantTotal,
    });

    const populatedOrder = await Order.findById(newOrder._id)
      .populate("client", "nomComplet email telephone")
      .populate("produits.produit", "nom prix");

    res.status(201).json({
      success: true,
      data: populatedOrder,
      message: "Commande créée avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la création de la commande",
      error: error.message,
    });
  }
};

// UPDATE order (status)
exports.updateOrder = async (req, res) => {
  try {
    const { statut } = req.body;

    if (!statut) {
      return res.status(400).json({
        success: false,
        message: "Le statut est obligatoire",
      });
    }

    const statuts_valides = [
      "en_attente",
      "confirmee",
      "expediee",
      "livree",
      "annulee",
    ];
    if (!statuts_valides.includes(statut)) {
      return res.status(400).json({
        success: false,
        message: `Statut invalide. Statuts valides: ${statuts_valides.join(", ")}`,
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { statut },
      { new: true, runValidators: true },
    )
      .populate("client", "nomComplet email telephone")
      .populate("produits.produit", "nom prix");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Commande non trouvée",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
      message: "Commande modifiée avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la modification de la commande",
      error: error.message,
    });
  }
};

// DELETE order
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Commande non trouvée",
      });
    }

    // Restaurer le stock des produits
    for (const item of order.produits) {
      const product = await Product.findById(item.produit);
      if (product) {
        product.quantiteStock += item.quantite;
        await product.save();
      }
    }

    await Order.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: order,
      message: "Commande supprimée avec succès et stock restauré",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression de la commande",
      error: error.message,
    });
  }
};

// GET orders by client
exports.getOrdersByClient = async (req, res) => {
  try {
    const orders = await Order.find({ client: req.params.clientId })
      .populate("client", "nomComplet email telephone")
      .populate("produits.produit", "nom prix");

    res.status(200).json({
      success: true,
      data: orders,
      message: "Commandes du client récupérées avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des commandes",
      error: error.message,
    });
  }
};
