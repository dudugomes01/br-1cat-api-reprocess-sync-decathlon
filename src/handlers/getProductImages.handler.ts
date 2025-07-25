import { getImagesFromDynamo } from "../services/GetImages.service";
import { buildImageUrl } from "../utils/buildImageUrl";
import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const code = event.queryStringParameters?.code;

  if (!code) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: "Missing required query param: code" }),
    };
  }

  try {
    const imagesFromDb = await getImagesFromDynamo(code);

    if (!imagesFromDb.length) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: "No images found for this product" }),
      };
    }

    const imageUrls = imagesFromDb.map(({ identifier }: { identifier: string }) => buildImageUrl(identifier));

    return {
      statusCode: 200,
      body: JSON.stringify({ image: imageUrls }),
    };
  } catch (error) {
    console.error("Error fetching images:", error);
    throw error; // Ensure Lambda fails if any record processing fails
  }
};
