import { AxiosInstance, AxiosRequestConfig, AxiosStatic } from "axios";
import * as dotenv from "dotenv";

dotenv.config();

export const SyncClubeDecathlonUserExample = async (
  httpClient: AxiosInstance,
  bearerToken: string,
  cpf: string,
) => {
  try {
    const config: AxiosRequestConfig = {
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": "application/json",
        "x-api-key": process.env.TEST,
        "X-Location": "BR",
      },
    };

    const body = {
      id: "cpf",
      value: cpf,
      country: "BR",
    };

    const { data } = (await httpClient.post<any>(
      'process.env.TEST/api/v1/clube-decathlon/user/sync',
      body,
      config,
    )) as any;
    return data;
  } catch (err) {
    console.error("Error syncing Clube Decathlon user:", err);
    throw new Error("Failed to sync Clube Decathlon user");
  }
};
