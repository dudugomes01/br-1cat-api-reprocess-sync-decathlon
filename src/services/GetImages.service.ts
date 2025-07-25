import { getCatalogSnapshot } from "../database/repository/CatalogSnapshot.repository";


export const getImagesFromDynamo = async (skuCode: string) => {
  const snapshot = await getCatalogSnapshot(skuCode);

  const images = snapshot?.one_value?.image || [];

  if (!images || images.length === 0) {
    return [];
  }

  return images;
};
