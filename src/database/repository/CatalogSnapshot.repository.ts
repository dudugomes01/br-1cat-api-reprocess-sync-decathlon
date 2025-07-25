import { CatalogSnapshotModel } from "../models/catalogSnapshot.model";
import { CatalogSnapshotObject } from "@src/types";

export const getCatalogSnapshot = async (
  skuCode: string
): Promise<CatalogSnapshotObject | undefined> => {
  const product = await CatalogSnapshotModel.get(skuCode);

  return product;
};