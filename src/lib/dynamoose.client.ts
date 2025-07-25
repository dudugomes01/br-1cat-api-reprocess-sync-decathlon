import { DynamoDB } from "@aws-sdk/client-dynamodb";
import dynamoose from "dynamoose";

let ddb;

if(process.env.APP_ENV === "local") {
 ddb = new dynamoose.aws.ddb.DynamoDB({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.DYNAMO_DB_ACCESS_KEY,
        secretAccessKey: process.env.DYNAMO_DB_SECRET
    }}
  );
} else {
  ddb = new DynamoDB({
    region: process.env.AWS_REGION
  });
}

dynamoose.aws.ddb.set(ddb);

