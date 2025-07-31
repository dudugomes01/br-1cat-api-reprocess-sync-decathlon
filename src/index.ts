import * as dotenv from 'dotenv';
dotenv.config();

import './lib/dynamoose.client';

import { handler as getProductImagesHandler } from './handlers/getProductImages.handler';
import { handler as getCatalogSnapshot } from './handlers/getCatalogSnapshot.handler';
import { handler as syncVtexCategory } from './handlers/syncVtexCategory.handler';
import { APIGatewayProxyEvent, SQSEvent, EventBridgeEvent, Context } from "aws-lambda";

// Type guard for API Gateway events
const isAPIGatewayEvent = (event: any): event is APIGatewayProxyEvent => {
  return event.httpMethod !== undefined && event.requestContext !== undefined;
};

// Type guard for SQS events
const isSQSEvent = (event: any): event is SQSEvent => {
  return Array.isArray(event.Records) &&
         event.Records.length > 0 &&
         event.Records[0].eventSource === 'aws:sqs';
};

// Type guard for EventBridge events
const isEventBridgeEvent = (event: any): event is EventBridgeEvent<string, any> => {
  return event.source !== undefined && 
         event['detail-type'] !== undefined && 
         event.detail !== undefined;
};

export const handler = async (event: any, context: Context) => {
  console.log('Event received.');

  try {
    if (isAPIGatewayEvent(event)) {
      return await getProductImagesHandler(event);
    }

    if (isSQSEvent(event)) {
      return await getCatalogSnapshot(event, context);
    }
    
    if (isEventBridgeEvent(event)) {
      return await syncVtexCategory();
    }

    console.warn("message: Invalid event format");

    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Invalid event format" }),
    };
  } catch (error) {
    console.error("Error :", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal server error" }),
    };
  }
};
