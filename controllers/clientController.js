const Client = require("../models/Client");

// GET all clients
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.find();
    res.status(200).json({
      success: true,
      data: clients,
      message: "Clients récupérés avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des clients",
      error: error.message,
    });
  }
};

// GET client by ID
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client non trouvé",
      });
    }
    res.status(200).json({
      success: true,
      data: client,
      message: "Client récupéré avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération du client",
      error: error.message,
    });
  }
};

// CREATE client
exports.createClient = async (req, res) => {
  try {
    const { nomComplet, email, telephone, ville } = req.body;

    // Validation des champs
    if (!nomComplet || !email || !telephone || !ville) {
      return res.status(400).json({
        success: false,
        message: "Tous les champs sont obligatoires",
      });
    }

    const newClient = await Client.create({
      nomComplet,
      email,
      telephone,
      ville,
    });

    res.status(201).json({
      success: true,
      data: newClient,
      message: "Client créé avec succès",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email déjà utilisé",
      });
    }
    res.status(500).json({
      success: false,
      message: "Erreur lors de la création du client",
      error: error.message,
    });
  }
};

// UPDATE client
exports.updateClient = async (req, res) => {
  try {
    const { nomComplet, email, telephone, ville } = req.body;

    const client = await Client.findByIdAndUpdate(
      req.params.id,
      {
        nomComplet,
        email,
        telephone,
        ville,
      },
      { new: true, runValidators: true },
    );

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      data: client,
      message: "Client modifié avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la modification du client",
      error: error.message,
    });
  }
};

// DELETE client
exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      data: client,
      message: "Client supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression du client",
      error: error.message,
    });
  }
};
