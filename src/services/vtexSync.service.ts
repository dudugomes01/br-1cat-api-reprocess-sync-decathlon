import { upsertCategory } from "../database/repository/vtexCategory.repository";
import { scrollVtexDataEntity } from "../lib/vtex.client"; // 1. Importe a nova função do client

export const syncVtex = async () => {
  console.log("🚀  Iniciando sincronização: VTEX -> DynamoDB");
  console.log(`🚀  Inserindo na tabela: ${process.env.DYNAMO_VTEX_CATEGORY}`);

  let mdToken: string | null = null;
  let itemsProcessed = 0;
  let hasMoreData = true;

  while (hasMoreData) {
    const { data, nextToken } = await scrollVtexDataEntity(mdToken);

    mdToken = nextToken;
    console.log("🌀 Novo token de scroll:", mdToken);

    if (!data || data.length === 0) {
      console.log("🏁 Nenhum dado retornado. Fim da sincronização.");
      hasMoreData = false;
      continue; // Pula para a próxima iteração do loop (que irá parar)
    }

    await Promise.all(
      data.map((item: any) =>
        upsertCategory(item.id_cat_sap, {
          id_cat_sap: item.id_cat_sap,
          id_vtex_category: item.id_vtex_category,
          sport: item.sport,
          sport_group: item.sport_group,
        })
      )
    );

    itemsProcessed += data.length;
    console.log(`✅ ${data.length} itens salvos. Total acumulado: ${itemsProcessed}`);

    // Se não houver mais token, fim da paginação
    if (!mdToken) {
      console.log("🏁 Scroll token ausente. Fim da paginação.");
      hasMoreData = false;
    }
  }

  return { success: true, itemsProcessed };
};