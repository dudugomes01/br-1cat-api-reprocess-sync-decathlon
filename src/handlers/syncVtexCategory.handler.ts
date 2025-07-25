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
    console.error("Error in EventBridge handler:", err);
    throw err;
  }
};