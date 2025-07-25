import dynamoose from "dynamoose";
import { Item } from "dynamoose/dist/Item";
import { CatalogSnapshotObject } from "@src/types"; // Supondo que suas interfaces estão em @src/types

// --- Schemas para a estrutura de 'sap_value' ---

const DadosCentroSchema = new dynamoose.Schema({
  material: String,
  centro: String,
  descricao_filial: String,
  rate: String,
  origem_centro: String,
  cest: String,
  cbenef: String,
  cdtb: String,
  codigo_lst: String,
  tributo_pdv: String,
  cod_servico_municipio: String,
  cod_sit_trib_iss: String,
  preco_venda: String,
  preco_promocional: String,
  estoque: String,
  organizacao_venda: String,
  regiao_centro: String,
  domicilio_fiscal: String,
  bloqueio_centro_zar06: String,
  bloqueio_qualidade_zar11: String,
  bloqueio_transferencia_zar11: String,
  bloqueio_pedidocompra_zar11: String,
});

const DadosEanSchema = new dynamoose.Schema({
  material: String,
  unidade_medida: String,
  contador: String,
  denominador: String,
  cod_ean_upc: String,
  categoria_ean: String,
  comprimento: String,
  largura: String,
  altura: String,
  unidade_dimensao: String,
  volume: String,
  unidade_volume: String,
  peso_bruto: String,
});

const DadosMaterialSchema = new dynamoose.Schema({
  material: String,
  modelo: String,
  perfil: String,
  data_criacao: String,
  data_modificacao: String,
  grupo_mercadoria: String,
  tipo_material: String,
  supermodelo: String,
  utilizacao: String,
  origem: String,
  ncm: String,
  nome_material_pt: String,
  nome_material_en: String,
  nome_material_fr: String,
  etapa_vida: String,
  gama: String,
  setor: String,
  universo: String,
  descricao_setor_en: String,
  descricao_universo_en: String,
  comprimento: String,
  largura: String,
  altura: String,
  peso_bruto: String,
  ean_unidade: String,
  unidade_uso: String,
  tamanho_ue: String,
  tracability: String,
  fornecedor_material: String,
  pedido: String,
  data_remessa: String,
  semana: String,
  supplly_modelo_referencia: String,
  nome_fornecedor: String,
  marca_paixao: String,
  dados_centros: {
    type: Array,
    schema: [DadosCentroSchema],
  },
  dados_ean: {
    type: Array,
    schema: [DadosEanSchema],
  },
});

const SapValuesSchema = new dynamoose.Schema({
  dados_material: {
    type: Object,
    schema: DadosMaterialSchema,
  },
});


// --- Schemas para a estrutura de 'one_value' ---

const LogoSchema = new dynamoose.Schema({
  "@type": String,
  identifier: String,
});

const BrandSchema = new dynamoose.Schema({
  logo: LogoSchema,
  name: String,
  "@type": String,
  identifier: String,
  additionalType: {
    type: Array,
    schema: [String],
  },
});

const ImageSchema = new dynamoose.Schema({
  "@type": String,
  keywords: String,
  identifier: String,
});

const ModelIdentifierSchema = new dynamoose.Schema({
  "@type": String,
  value: String,
  propertyID: String,
});

const ModelSchema = new dynamoose.Schema({
  "@type": String,
  identifier: ModelIdentifierSchema,
});

const WeightSchema = new dynamoose.Schema({
  "@type": String,
  value: Number,
  unitText: String,
});

const AudienceSchema = new dynamoose.Schema({
  name: String,
  "@type": String,
  audienceType: String,
});

const AdditionalPropertySchema = new dynamoose.Schema({
  "@additionalPropertyType": String,
  "@type": String,
  name: String,
  propertyID: String,
  value: dynamoose.type.ANY, // Mantido como ANY devido à alta variabilidade
});

const OneValuesSchema = new dynamoose.Schema({
  sku: String,
  name: String,
  "@type": String,
  brand: BrandSchema,
  image: {
    type: Array,
    schema: [ImageSchema],
  },
  model: {
    type: Array,
    schema: [ModelSchema],
  },
  state: String,
  gtin13: {
    type: Array,
    schema: [String],
  },
  weight: WeightSchema,
  "@context": String,
  audience: AudienceSchema,
  isDeleted: Boolean,
  description: String,
  additionalProperty: {
    type: Array,
    schema: [AdditionalPropertySchema],
  },
});


// --- Schema Raiz (Principal) para a Tabela ---
const CatalogSnapshotSchema = new dynamoose.Schema(
  {
    PK: { type: String, hashKey: true },
    supermodel_id: String,
    model_id: String,
    sku_code: String,
    sku_id: String,
    sap_transaction_id: String,
    sap_value: SapValuesSchema,
    one_transaction_id: String,
    one_value: OneValuesSchema,
    one_flags: Object,
    sap_flags: Object,
    etapa_vida: String,
    sap_status: Boolean,
    one_status: String,
    one_updated_at: String,
    sap_updated_at: String,
    vtex_product_id: String,
    vtex_sku_id: String,
  },
  {
    saveUnknown: true,
  }
);

export const CatalogSnapshotModel = dynamoose.model<Item & CatalogSnapshotObject>(
  process.env.DYNAMO_CATALOG_SNAPSHOT,
  CatalogSnapshotSchema,
  {
    create: false,
    waitForActive: false,
  }
);

export type CatalogSnapshotDocument = Item & CatalogSnapshotObject;