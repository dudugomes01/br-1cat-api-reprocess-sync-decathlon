import axios from "axios";
import { upsertCategory } from "../database/repository/vtexCategoryRepository";

export const syncVtex = async () => {
  console.log("🚀 Iniciando sincronização: VTEX -> DynamoDB");

  let mdToken: string | null = null;
  let itemsProcessed = 0;
  const VtexApiUrl = `${process.env.VTEX_URL}/api/dataentities/${process.env.VTEX_DATA_ENTITY}/scroll`;

  while (true) {
    const params: any = {
      _size: 1000,
      _fields: "id_cat_sap,id_vtex_category,sport,sport_group",
    };
    if (mdToken) {
      params._token = mdToken;
    }

    const response = await axios.get(VtexApiUrl, {
      params,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/vnd.vtex.ds.v10+json",
        "X-VTEX-API-AppKey": process.env.VTEX_APP_KEY!,
        "X-VTEX-API-AppToken": process.env.VTEX_APP_TOKEN!,
      },
    });

    const data = response.data;
    mdToken = response.headers["x-vtex-md-token"];
    console.log("🌀 Novo token de scroll:", mdToken);

    if (!data || data.length === 0) {
      console.log("🏁 Nenhum dado retornado. Fim da sincronização.");
      break;
    }

    await Promise.all(
      data.map((item: any) =>
        upsertCategory(item.id_cat_sap, {
          id_cat_sap: item.id_cat_sap,
          id_vtex_category: item.id_vtex_category,
          sport: item.sport || "XPTO",
          sport_group: item.sport_group,
        })
      )
    );

    itemsProcessed += data.length;
    console.log(`✅ ${data.length} itens salvos. Total acumulado: ${itemsProcessed}`);

    // Se não houver mais token, fim da paginação
    if (!mdToken) {
      console.log("🏁 Scroll token ausente. Fim da paginação.");
      break;
    }
  }

  return { success: true, itemsProcessed };
};
