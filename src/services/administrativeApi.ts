import { Province, Ward, ApiResponse } from "../types/Employee";

const API_BASE_URL = "https://tinhthanhpho.com/api/v1";
const API_KEY = "hvn_3xCOGh3UsDUNtVj3ciYUTdmEGP4EAp2M";

export const administrativeApi = {
  async getProvinces(
    keyword?: string,
    limit: number = 100
  ): Promise<Province[]> {
    try {
      const params = new URLSearchParams();
      if (keyword) params.append("keyword", keyword);
      params.append("limit", limit.toString());

      const response = await fetch(`${API_BASE_URL}/new-provinces?${params}`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<Province> = await response.json();
      return result.data;
    } catch (error) {
      throw error;
    }
  },

  async getWards(
    provinceCode: string,
    keyword?: string,
    limit: number = 100
  ): Promise<Ward[]> {
    try {
      const params = new URLSearchParams();
      if (keyword) params.append("keyword", keyword);
      params.append("limit", limit.toString());

      const response = await fetch(
        `${API_BASE_URL}/new-provinces/${provinceCode}/wards?${params}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse<Ward> = await response.json();
      return result.data;
    } catch (error) {
      console.error("Error fetching wards:", error);
      throw error;
    }
  },
};
