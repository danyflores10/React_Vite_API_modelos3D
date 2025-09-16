import api from "../api/apiClient";
import type { SketchfabSearchResponse } from "../types/sketchfab";

export async function searchModels(query: string, page = 1, perPage = 12) {
  const { data } = await api.get<SketchfabSearchResponse>("/models", {
    params: {
      search: query,
      downloadable: true,
      sort_by: "likeCount",
      page,
      per_page: perPage,
    },
  });
  return data;
}
