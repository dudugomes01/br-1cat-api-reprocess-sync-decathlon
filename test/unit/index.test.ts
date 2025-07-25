import { handler } from "../../src/index";
import axios from "axios";
import * as vtexCategoryRepository from "../../src/database/repository/vtexCategory.repository";

jest.mock("axios");
jest.mock("../../src/database/models/catalogSnapshot.model", () => ({}));
jest.mock("../../src/database/repository/catalogSnapshot.repository", () => ({}));
jest.mock("../../src/services/getImages.service", () => ({}));
jest.mock("../../src/handlers/getProductImages.handler", () => ({}));
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("../../src/database/repository/vtexCategory.repository", () => ({
  upsertCategory: jest.fn()
}));

describe("Lambda handler - VTEX Sync", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deve sincronizar categorias VTEX e salvar no DynamoDB", async () => {
    // Simula resposta da API VTEX
    mockedAxios.get.mockResolvedValueOnce({
      data: [
        {
          id_cat_sap: "123",
          id_vtex_category: "456",
          sport: "futebol",
          sport_group: "grupoA"
        },
        {
          id_cat_sap: "789",
          id_vtex_category: "101112",
          sport: "basquete",
          sport_group: "grupoB"
        }
      ],
      headers: {
        "x-vtex-md-token": undefined
      }
    });

    const upsertMock = vtexCategoryRepository.upsertCategory as jest.Mock;
    upsertMock.mockResolvedValue({});

    const response = await handler({}, {} as any) as {
      statusCode: number;
      body: string;
    };

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toEqual({
      success: true,
      itemsProcessed: 2
    });

    expect(upsertMock).toHaveBeenCalledTimes(2);
  });
});
