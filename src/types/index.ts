// --- Interfaces para a estrutura de 'sap_value' ---

/**
 * Representa os dados de um centro (filial) específico.
 */
export interface DadosCentro {
  material?: string;
  centro?: string;
  descricao_filial?: string;
  rate?: string;
  origem_centro?: string;
  cest?: string;
  cbenef?: string;
  cdtb?: string;
  codigo_lst?: string;
  tributo_pdv?: string;
  cod_servico_municipio?: string;
  cod_sit_trib_iss?: string;
  preco_venda?: string;
  preco_promocional?: string;
  estoque?: string;
  organizacao_venda?: string;
  regiao_centro?: string;
  domicilio_fiscal?: string;
  bloqueio_centro_zar06?: string;
  bloqueio_qualidade_zar11?: string;
  bloqueio_transferencia_zar11?: string;
  bloqueio_pedidocompra_zar11?: string;
}

/**
 * Representa os dados de um código EAN específico.
 */
export interface DadosEan {
  material?: string;
  unidade_medida?: string;
  contador?: string;
  denominador?: string;
  cod_ean_upc?: string;
  categoria_ean?: string;
  comprimento?: string;
  largura?: string;
  altura?: string;
  unidade_dimensao?: string;
  volume?: string;
  unidade_volume?: string;
  peso_bruto?: string;
}

/**
 * Contém os dados mestre do material vindos do SAP.
 */
export interface DadosMaterial {
  material?: string;
  modelo?: string;
  perfil?: string;
  data_criacao?: string;
  data_modificacao?: string;
  grupo_mercadoria?: string;
  tipo_material?: string;
  supermodelo?: string;
  utilizacao?: string;
  origem?: string;
  ncm?: string;
  nome_material_pt?: string;
  nome_material_en?: string;
  nome_material_fr?: string;
  etapa_vida?: string;
  gama?: string;
  setor?: string;
  universo?: string;
  descricao_setor_en?: string;
  descricao_universo_en?: string;
  comprimento?: string;
  largura?: string;
  altura?: string;
  peso_bruto?: string;
  ean_unidade?: string;
  unidade_uso?: string;
  tamanho_ue?: string;
  tracability?: string;
  fornecedor_material?: string;
  pedido?: string;
  data_remessa?: string;
  semana?: string;
  supplly_modelo_referencia?: string;
  nome_fornecedor?: string;
  marca_paixao?: string;
  dados_centros: DadosCentro[];
  dados_ean: DadosEan[];
}

/**
 * Agrupa todos os valores vindos do SAP.
 */
export interface SapValues {
  dados_material: DadosMaterial;
}


// --- Interfaces para a estrutura de 'one_value' ---

/**
 * Representa um objeto de imagem com seu tipo, identificador e palavras-chave.
 */
export interface ImageObject {
  "@type": string;
  identifier: string;
  keywords?: string;
}

/**
 * Representa o logo de uma marca.
 */
export interface LogoObject {
  "@type": string;
  identifier: string;
}

/**
 * Representa a marca (brand) do produto.
 */
export interface Brand {
  logo: LogoObject;
  name: string;
  "@type": string;
  identifier: string;
  additionalType: string[];
}

/**
 * Representa um identificador de valor de propriedade.
 */
export interface PropertyValueIdentifier {
  "@type": string;
  value: string;
  propertyID: string;
}

/**
 * Representa o modelo do produto.
 */
export interface ProductModel {
  "@type": string;
  identifier: PropertyValueIdentifier;
}

/**

 * Representa uma medida de peso.
 */
export interface Weight {
  "@type": string;
  value: number;
  unitText: string;
}

/**
 * Representa o público-alvo do produto.
 */
export interface Audience {
  name: string;
  "@type": string;
  audienceType: string;
}

/**
 * Representa uma propriedade adicional genérica, cujo valor pode ter múltiplos formatos.
 * O tipo de 'value' é uma união dos possíveis formatos para maior segurança de tipo.
 */
export interface AdditionalProperty {
  "@additionalPropertyType"?: string;
  "@type": string;
  name: string;
  propertyID?: string;
  value: any; // Usado para cobrir a alta variabilidade, conforme schema `dynamoose.type.ANY`
}

/**
 * Contém os dados enriquecidos do produto, geralmente da plataforma "ONE".
 */
export interface OneValue {
  sku?: string;
  name: string;
  "@type": string;
  brand: Brand;
  image: ImageObject[];
  model: ProductModel[];
  state: string;
  gtin13: string[];
  weight: Weight;
  "@context": string;
  audience: Audience;
  isDeleted: boolean;
  description: string;
  additionalProperty: AdditionalProperty[];
}


// --- Interface Principal ---

/**
 * Representa o objeto completo do snapshot de catálogo no DynamoDB.
 */
export interface CatalogSnapshotObject {
  supermodel_id?: string;
  model_id?: string;
  sku_code?: string;
  sku_id?: string;
  sap_transaction_id?: string;
  sap_value?: SapValues;
  one_transaction_id?: string;
  one_value?: OneValue;
  one_flags?: Record<string, any>; // Objeto genérico
  sap_flags?: Record<string, any>; // Objeto genérico
  etapa_vida?: string;
  sap_status?: boolean;
  one_status?: string;
  one_updated_at?: string;
  sap_updated_at?: string;
  vtex_product_id?: string;
  vtex_sku_id?: string;
}

export interface VtexCategoryObject {
    id_cat_sap: Number,
    id_vtex_category: Number,
    sport: String,
    sport_group: String,
  }

export interface SQSMessagePayload {
  sku_code: string;
}

export interface SuccessMessageSchema {
  integration_type: "one";
  supermodel_id: string;
  model_id: string;
  sku_code: string;
  sku_id: string;
  one_transaction_id: string;
  sap_transaction_id: string;
  one_value: Object;
  sap_value: Object;
  one_status: string;
  sap_status: boolean;
  etapa_vida: string;
  vtex_product_id: string;
  vtex_sku_id: string;
}

export interface ProcessedMessage {
  id: string;
  status: "SUCCESS" | "ERROR";
  errorInfo?: string;
}