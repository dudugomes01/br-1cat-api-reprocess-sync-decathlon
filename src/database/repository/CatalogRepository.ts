import { CatalogModel } from "../models/Catalog";

export const getCatalog = async (catalogId: string) => {
  try {
    return await CatalogModel.get(catalogId);
  } catch (error) {
    console.error("Error fetching catalog:", error);
    throw new Error("Could not fetch catalog");
  }
};

export const putCatalog = async (catalog: any) => {
  try {
    await CatalogModel.create(catalog);
    return catalog;
  } catch (error) {
    console.error("Error saving catalog:", error);
    throw new Error("Could not save catalog");
  }
};

export const deleteCatalog = async (catalogId: string) => {
  try {
    await CatalogModel.delete(catalogId);
    return { success: true };
  } catch (error) {
    console.error("Error deleting catalog:", error);
    throw new Error("Could not delete catalog");
  }
};

export const listCatalogs = async () => {
  try {
    return await CatalogModel.scan().exec();
  } catch (error) {
    console.error("Error listing catalogs:", error);
    throw new Error("Could not list catalogs");
  }
};

export const updateCatalog = async (catalogId: string, updates: any) => {
  try {
    const updatedCatalog = await CatalogModel.update({ catalogId }, updates);
    return updatedCatalog;
  } catch (error) {
    console.error("Error updating catalog:", error);
    throw new Error("Could not update catalog");
  }
};

// General upsert using the model (like update, but more flexible)
export const upsertItem = async (
  tableName: string, // Note: unused here, since we use the CatalogModel directly
  primaryKey: Record<string, any>,
  item: Record<string, any>
) => {
  try {
    const updatedItem = await CatalogModel.update(primaryKey, item);
    return updatedItem;
  } catch (error) {
    console.error("Error upserting item:", error);
    throw new Error("Could not upsert item");
  }
};
