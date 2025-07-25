import "../lib/dynamooseClient";
import { syncVtex } from "../services/VtexSyncService";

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