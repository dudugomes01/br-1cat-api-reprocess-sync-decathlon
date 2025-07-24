import dynamoose from "dynamoose";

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

export const VtexCategoryModel = dynamoose.model(
  process.env.DYNAMO_TABLE_NAME || "VTEX_CATEGORY",
  VtexCategorySchema
);
