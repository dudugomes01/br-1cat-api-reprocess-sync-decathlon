import axios from "axios";

interface VtexScrollResponse {
  data: any[];
  nextToken: string | null;
}

export const scrollVtexDataEntity = async (
  mdToken: string | null
): Promise<VtexScrollResponse> => {
  const vtexApiUrl = `${process.env.VTEX_URL}/api/dataentities/${process.env.VTEX_DATA_ENTITY}/scroll`;

  const params: any = {
    _size: 1000,
    _fields: "id_cat_sap,id_vtex_category,sport,sport_group",
  };

  if (mdToken) {
    params._token = mdToken;
  }

  const response = await axios.get(vtexApiUrl, {
    params,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/vnd.vtex.ds.v10+json",
      "X-VTEX-API-AppKey": process.env.VTEX_APP_KEY!,
      "X-VTEX-API-AppToken": process.env.VTEX_APP_TOKEN!,
    },
  });

  const data = response.data;
  const nextToken = response.headers["x-vtex-md-token"] || null;

  return { data, nextToken };
};