export interface Snapshot {
  PK: string, // Chave de Partição
  supermodel_id: string,
  model_id: string,
  sku_code: string,
  sku_id: string,
  one_transaction_id: string,
  sap_transaction_id: string,
  one_value: object,
  sap_value: object,
  one_status: string,
  sap_status: boolean,
  one_flags: object,
  one_updated_at: string,
  sap_flags: object,
  images: object,
}
