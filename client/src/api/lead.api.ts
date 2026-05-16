import { API } from "./axios";
import { type Lead } from "../types/lead.types";

interface Params {
  search?: string;

  status?: string;

  source?: string;

  page?: number;
}

export const getLeads = async (
  params: Params
) => {
  const response = await API.get(
    "/leads",
    {
      params,
    }
  );
  

  return response.data;
};
export type LeadPayload = Pick<Lead, "name" | "email" | "status" | "source">;

export const createLead = async (
  data: LeadPayload
) => {
  const response = await API.post(
    "/leads",
    data
  );

  return response.data;
};

export const updateLead = async (
  id: string,
  data: Partial<LeadPayload>
) => {
  const response = await API.put(
    `/leads/${id}`,
    data
  );

  return response.data;
};

export const deleteLead = async (
  id: string
) => {
  const response = await API.delete(
    `/leads/${id}`
  );

  return response.data;
};
