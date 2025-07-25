import "../lib/dynamoose.client";
import { syncVtex } from "../services/VtexSync.service";

export const handler = async () => {
  try {
    const result = await syncVtex();
    return {
      statusCode: 200,
      body: JSON.stringify(result),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
