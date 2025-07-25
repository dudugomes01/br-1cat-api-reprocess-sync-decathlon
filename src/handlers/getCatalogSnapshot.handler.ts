import { SQSEvent, SQSRecord, Context } from "aws-lambda";
import { SQSMessagePayload, SuccessMessageSchema } from "../types";

import { getSnapshotFromDynamo } from "../services/GetSnapshot.service";

async function processRecord(record: SQSRecord): Promise<void> {
  const messageId = record.messageId;
  console.log(`Processing Message ${messageId}`);

  const { sku_code }: SQSMessagePayload = JSON.parse(record.body); 

  const snapshot = await getSnapshotFromDynamo({ sku_code });

  const messageSchema: SuccessMessageSchema = {
    integration_type: "one",
    supermodel_id: snapshot.supermodelId,
    model_id: snapshot.modelId,
    sku_code: snapshot.skuCode,
    sku_id: snapshot.skuId,
    one_transaction_id: snapshot.oneTransactionId,
    one_status: snapshot.oneStatus,
    one_value: snapshot.oneValue,
    sap_transaction_id: snapshot.sapTransactionId,
    sap_status: snapshot.sapStatus,
    sap_value: snapshot.sapValue,
    etapa_vida: snapshot.etapaVida,
    vtex_product_id: snapshot.vtexProductId,
    vtex_sku_id: snapshot.vtexSkuId,
  };

  console.log(`SNS Output:`, messageSchema);

  // await sendToOneCatalogProducerTopic(messageSchema);

  console.log(`Process ${snapshot} Finished`);
}

export const handler = async (event: SQSEvent, context: Context) => {
  try {
    console.log("Processing SQS event...");

    // Process all records in parallel
    await Promise.all(event.Records.map((record) => processRecord(record)));

    /* ✅ Adicionado: Loop 'for...of' que processa um de cada vez para filas FIFO
    * for (const record of event.Records) {
    *   // O 'await' aqui DENTRO do loop pausa a execução
    *   // até que a promessa de processRecord() seja resolvida ou rejeitada.
    *   await processRecord(record);
    * }
    */

    console.log("Successfully processed all records");
    return {
      status: "SUCCESS",
      processedMessageIds: event.Records.map(r => r.messageId),
      processedMessageBodies: event.Records.map(r => r.body),
    };
    
  } catch (error) {
    console.error("Error in SQS handler:", error);
    throw error; // Ensure Lambda fails if any record processing fails
  }
};