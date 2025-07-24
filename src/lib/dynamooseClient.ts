import { DynamoDB } from "@aws-sdk/client-dynamodb";
import dynamoose from "dynamoose";
import dotenv from "dotenv";

dotenv.config();

const ddb = new DynamoDB({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.DYNAMO_DB_ACCESS_KEY!,
    secretAccessKey: process.env.DYNAMO_DB_SECRET!,
  },
});

dynamoose.aws.ddb.set(ddb);
