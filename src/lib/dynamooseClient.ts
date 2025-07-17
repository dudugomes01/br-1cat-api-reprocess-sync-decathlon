const dynamoose = require("dynamoose");

// Create new DynamoDB instance
export const dynamoClient = new dynamoose.aws.ddb.DynamoDB({
	"credentials": {
		"accessKeyId": process.env.DINAMO_ACCESS_KEY_ID || "ACCESS",
		"secretAccessKey": process.env.DINAMO_SECRET_ACCESS_KEY
	},
	"region": process.env.DINAMO_REGION,
});

// Set DynamoDB instance to the Dynamoose DDB instance
dynamoose.aws.ddb.set(dynamoClient);


