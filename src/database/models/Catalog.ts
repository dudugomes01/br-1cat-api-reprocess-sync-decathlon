// src/models/Catalog.ts
import dynamoose from "dynamoose";

// Definição do schema
const catalogSchema = new dynamoose.Schema(
  {
    catalogId: {
      type: String,
      hashKey: true,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: String,
    // Adicione outros campos aqui conforme necessário
  },
  {
    timestamps: true, // Cria automaticamente os campos createdAt e updatedAt
  }
);

// Criação do modelo
export const CatalogModel = dynamoose.model(
  process.env.CATALOG_TABLE_NAME || "Catalog",
  catalogSchema
);
