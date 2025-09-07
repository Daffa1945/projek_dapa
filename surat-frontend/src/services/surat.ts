// src/services/surat.ts
import { api, getCsrf } from "../lib/axios";

export async function fetchTypes() {
  const { data } = await api.get("/api/surat-types");   // <-- tambahkan /api
  return data as Array<{ id: number; code: string; name: string; fields: any[] }>;
}

export async function fetchMyRequests() {
  const { data } = await api.get("/api/m/surat");       // <-- tambahkan /api
  return data as any[];
}

export async function createRequest(payload: { surat_type_id: number; data: any }) {
  await getCsrf();
  const { data } = await api.post("/api/m/surat", payload); // <-- tambahkan /api
  return data;
}
