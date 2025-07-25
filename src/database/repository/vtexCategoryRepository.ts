import { VtexCategoryModel } from "../models/VtexCategory";

export const upsertCategory = async (
  id_cat_sap: number,
  data: Partial<Record<string, any>>
) => {
  const PK = String(id_cat_sap);
  return await VtexCategoryModel.update({ PK }, data);
};
