const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    dateCommande: {
      type: Date,
      default: Date.now,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    produits: [
      {
        produit: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantite: {
          type: Number,
          required: true,
          min: 1,
        },
        prixUnitaire: {
          type: Number,
          required: true,
        },
      },
    ],
    montantTotal: {
      type: Number,
      required: true,
      min: 0,
    },
    statut: {
      type: String,
      enum: ["en_attente", "confirmee", "expediee", "livree", "annulee"],
      default: "en_attente",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
