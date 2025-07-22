import { dynamoClient } from "@src/lib/dynamooseClient";

export const getCatalog = async (catalogId: string) => {
  const params = {
    TableName: process.env.CATALOG_TABLE_NAME || "Catalog",
    Key: {
      catalogId: catalogId,
    },
  };
  try {
    const result = await dynamoClient.get(params).promise();
    return result.Item;
  } catch (error) {
    console.error("Error fetching catalog:", error);
    throw new Error("Could not fetch catalog");
  }
};

export const putCatalog = async (catalog: any) => {
  const params = {
    TableName: process.env.CATALOG_TABLE_NAME || "Catalog",
    Item: catalog,
  };
  try {
    await dynamoClient.put(params).promise();
    return catalog;
  } catch (error) {
    console.error("Error saving catalog:", error);
    throw new Error("Could not save catalog");
  }
}

export const deleteCatalog = async (catalogId: string) => {
  const params = {
    TableName: process.env.CATALOG_TABLE_NAME || "Catalog",
    Key: {
      catalogId: catalogId,
    },
  };
  try {
    await dynamoClient.delete(params).promise();
    return { success: true };
  } catch (error) {
    console.error("Error deleting catalog:", error);
    throw new Error("Could not delete catalog");
  }
}

export const listCatalogs = async () => {
  const params = {
    TableName: process.env.CATALOG_TABLE_NAME || "Catalog",
  };
  try {
    const result = await dynamoClient.scan(params).promise();
    return result.Items;
  } catch (error) {
    console.error("Error listing catalogs:", error);
    throw new Error("Could not list catalogs");
  }
}

export const updateCatalog = async (catalogId: string, updates: any) => {
  const params = {
    TableName: process.env.CATALOG_TABLE_NAME || "Catalog",
    Key: {
      catalogId: catalogId,
    },
    UpdateExpression: "set #name = :name, #description = :description",
    ExpressionAttributeNames: {
      "#name": "name",
      "#description": "description",
    },
    ExpressionAttributeValues: {
      ":name": updates.name,
      ":description": updates.description,
    },
    ReturnValues: "UPDATED_NEW",
  };
  try {
    const result = await dynamoClient.update(params).promise();
    return result.Attributes;
  } catch (error) {
    console.error("Error updating catalog:", error);
    throw new Error("Could not update catalog");
  }
}

// Helper function to build UpdateExpression, ExpressionAttributeNames, and ExpressionAttributeValues
const buildUpdateExpression = (item: Record<string, any>) => {
  let UpdateExpression = "set ";
  const ExpressionAttributeNames: Record<string, string> = {};
  const ExpressionAttributeValues: Record<string, any> = {};
  let first = true;

  for (const key in item) {
    if (item.hasOwnProperty(key)) {
      if (!first) {
        UpdateExpression += ", ";
      }
      UpdateExpression += `#${key} = :${key}`;
      ExpressionAttributeNames[`#${key}`] = key;
      ExpressionAttributeValues[`:${key}`] = item[key];
      first = false;
    }
  }
  return { UpdateExpression, ExpressionAttributeNames, ExpressionAttributeValues };
};

export const upsertItem = async (
  tableName: string,
  primaryKey: Record<string, any>,
  item: Record<string, any>
) => {
  const { UpdateExpression, ExpressionAttributeNames, ExpressionAttributeValues } =
    buildUpdateExpression(item);

  const params = {
    TableName: tableName,
    Key: primaryKey,
    UpdateExpression,
    ExpressionAttributeNames,
    ExpressionAttributeValues,
    ReturnValues: "ALL_NEW", // Returns all attributes of the item after the update
  };

  try {
    const result = await dynamoClient.update(params).promise();
    return result.Attributes;
  } catch (error) {
    console.error(`Error upserting item in table ${tableName}:`, error);
    throw new Error(`Could not upsert item in table ${tableName}`);
  }
};
