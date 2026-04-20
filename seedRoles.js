require("dotenv").config();
const mongoose = require("mongoose");
const Role = require("./models/Role");

const seedRoles = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const roles = [
      {
        name: "admin",
        description: "Accès complet à tous les modules",
        permissions: {
          clients: { create: true, read: true, update: true, delete: true },
          produits: { create: true, read: true, update: true, delete: true },
          commandes: { create: true, read: true, update: true, delete: true },
        },
      },
      {
        name: "commercial",
        description: "Gère les clients et les commandes",
        permissions: {
          clients: { create: true, read: true, update: true, delete: false },
          produits: { create: false, read: true, update: false, delete: false },
          commandes: { create: true, read: true, update: true, delete: false },
        },
      },
      {
        name: "magasinier",
        description: "Gère les produits et consulte les commandes",
        permissions: {
          clients: { create: false, read: true, update: false, delete: false },
          produits: { create: true, read: true, update: true, delete: false },
          commandes: {
            create: false,
            read: true,
            update: false,
            delete: false,
          },
        },
      },
      {
        name: "consultation",
        description: "Accès en lecture seule",
        permissions: {
          clients: { create: false, read: true, update: false, delete: false },
          produits: { create: false, read: true, update: false, delete: false },
          commandes: {
            create: false,
            read: true,
            update: false,
            delete: false,
          },
        },
      },
    ];

    for (const roleData of roles) {
      const existingRole = await Role.findOne({ name: roleData.name });
      if (!existingRole) {
        const role = new Role(roleData);
        await role.save();
        console.log(`Role ${roleData.name} created`);
      } else {
        console.log(`Role ${roleData.name} already exists`);
      }
    }

    console.log("Roles seeded successfully");
  } catch (error) {
    console.error("Error seeding roles:", error);
  } finally {
    mongoose.connection.close();
  }
};

seedRoles();
