import { getCatalogSnapshot } from "../database/repository/CatalogSnapshot.repository";


interface getSnapshotParams {
  sku_code: string;
}

export async function getSnapshotFromDynamo({ sku_code }: getSnapshotParams) {
  try {
    const result = await getCatalogSnapshot(sku_code);

    if (! result) throw new Error(`Snapshot ${sku_code} not found`);

    console.log(`Snapshot ${sku_code} retrieved`);

    const snapshot = result;
    return {
      supermodelId: snapshot.supermodel_id ?? "",
      modelId: snapshot.model_id ?? "",
      skuCode: sku_code,
      skuId: snapshot.sku_id,
      oneTransactionId: snapshot.one_transaction_id,
      oneValue: snapshot.one_value,
      oneStatus: snapshot.one_status,
      sapTransactionId: snapshot.sap_transaction_id,
      sapFlags: snapshot.sap_flags ?? {},
      sapValue: snapshot.sap_value ?? {},
      sapStatus: snapshot.sap_status ?? false,
      vtexProductId: snapshot.vtex_product_id,
      vtexSkuId: snapshot.vtex_sku_id,
      etapaVida: snapshot.etapa_vida
    };
  } catch (err) {
    console.error(`Failed to get Snapshot ${sku_code}`);
    throw err;
  }
}