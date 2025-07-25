import dynamoose from "dynamoose";
import { Item } from "dynamoose/dist/Item";
import { VtexCategoryObject } from "@src/types"; 

const VtexCategorySchema = new dynamoose.Schema(
  {
    PK: {
      type: String,
      hashKey: true,
    },
    id_cat_sap: Number,
    id_vtex_category: Number,
    sport: String,
    sport_group: String,
  },
  {
    saveUnknown: true,
    timestamps: false,
  }
);

export const VtexCategoryModel = dynamoose.model<Item & VtexCategoryObject>(
  process.env.DYNAMO_VTEX_CATEGORY,
  VtexCategorySchema,
  {
    create: false,
    waitForActive: false,
  }
);

export type VtexCategoryDocument = Item & VtexCategoryObject;