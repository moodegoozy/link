import { useQuery } from "@tanstack/react-query";
import { providers } from "../lib/api";

export function useProviders(filters?: { category?: string; city?: string }) {
  return useQuery({
    queryKey: ["providers", filters],
    queryFn: () => providers.list(filters),
  });
}

export function useProvider(id: string) {
  return useQuery({
    queryKey: ["provider", id],
    queryFn: () => providers.get(id),
    enabled: !!id,
  });
}
