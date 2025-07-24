import { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from "aws-lambda";
// Set envariment
import * as dotenv from 'dotenv';
dotenv.config();
import "./lib/dynamooseClient";
import { syncVtex } from "./services/vtexSyncService";
import { VtexCategoryModel } from "./database/models/VtexCategory";

export const handler = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    // Sincroniza os dados da VTEX e salva no DynamoDB
    const vtexData = await syncVtex();

    // Retorna todos os itens do DynamoDB após o sync
    const items = await VtexCategoryModel.scan().exec();

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Dados sincronizados com sucesso",
        dynamoItems: items,
      }),
    };
  } catch (err: any) {
    console.error("Erro ao sincronizar e retornar dados:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
