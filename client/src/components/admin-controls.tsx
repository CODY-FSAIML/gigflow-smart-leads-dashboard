import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ShieldCheck } from "lucide-react";

import { getUsers, promoteUser } from "../api/user.api";
import Button from "./ui/button";
import Card from "./ui/card";

export default function AdminControls() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 1000 * 60,
  });

  const promoteMutation = useMutation({
    mutationFn: promoteUser,
    onSuccess: () => {
      toast.success("User promoted to admin");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (mutationError: any) => {
      toast.error(mutationError.response?.data?.message || "Promotion failed");
    },
  });

  const users = data?.users ?? [];
  const salesUsers = users.filter((user) => user.role === "sales");

  return (
    <Card variant="glass" className="mt-6 p-4 sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
            Admin Controls
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">
            User promotion
          </h2>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-white/70">
          <ShieldCheck className="h-5 w-5" />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="h-14 rounded-lg bg-white/[0.06] animate-pulse"
            />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm text-white/55">
          Unable to load users.
        </p>
      ) : salesUsers.length === 0 ? (
        <p className="rounded-lg border border-white/10 bg-white/[0.035] p-4 text-sm text-white/55">
          No sales users are waiting for promotion.
        </p>
      ) : (
        <div className="divide-y divide-white/[0.06] overflow-hidden rounded-lg border border-white/10">
          {salesUsers.map((user) => (
            <div
              key={user.id || user._id || user.email}
              className="flex flex-col gap-3 bg-white/[0.025] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-white">
                  {user.name || user.email}
                </p>
                <p className="mt-1 truncate text-sm text-white/45">
                  {user.email}
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => promoteMutation.mutate(user.id || user._id || "")}
                loading={promoteMutation.isPending}
                disabled={!user.id && !user._id}
              >
                Promote User
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
