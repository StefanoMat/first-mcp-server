import axios, { AxiosInstance } from "axios";

const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 10000,
});

export type Deeplink = Record<string, unknown>;

export async function getAllDeeplinks(): Promise<Deeplink[]> {
  const res = await api.get<Deeplink[]>("/deeplinks");
  return res.data;
}
