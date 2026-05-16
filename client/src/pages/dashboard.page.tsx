import { useCallback, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Download, Plus, RotateCcw } from "lucide-react";

import { deleteLead, getLeads } from "../api/lead.api";
import AddLeadModal from "../components/add-lead-model";
import AdminControls from "../components/admin-controls";
import Filters from "../components/filters";
import LeadsTable from "../components/leads-table";
import useDebounce from "../hooks/use-debounce";
import DashboardLayout from "../components/layout/dashboard-layout";
import Button from "../components/ui/button";
import Card from "../components/ui/card";
import ConfirmationModal from "../components/ui/confirmation-modal";
import EmptyState from "../components/ui/empty-state";
import { TableSkeleton } from "../components/ui/skeleton";
import { useAuthStore } from "../store/auth.store";
import { type Lead } from "../types/lead.types";

interface LeadsResponse {
  leads: Lead[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
}

function DashboardPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [source, setSource] = useState("");
  const [page, setPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";
  const isSales = user?.role === "sales";
  const debouncedSearch = useDebounce(search, 500);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery<LeadsResponse, any>({
    queryKey: ["leads", debouncedSearch, status, source, page],
    queryFn: () => getLeads({ search: debouncedSearch, status, source, page }),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteLead,
    onSuccess: () => {
      toast.success("Lead deleted");
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      setDeleteConfirmId(null);
    },
    onError: (mutationError: any) => {
      toast.error(mutationError.response?.data?.message || "Failed to delete lead");
    },
  });

  const leads = data?.leads ?? [];
  const totalPages = data?.pagination?.pages ?? 1;
  const totalLeads = data?.pagination?.total ?? 0;
  const qualifiedLeads = leads.filter((lead) => lead.status === "qualified").length;
  const newLeads = leads.filter((lead) => lead.status === "new").length;

  const memoizedLeads = useMemo(() => leads, [leads]);

  const handleDelete = useCallback((id: string) => {
    setDeleteConfirmId(id);
  }, []);

  const handleEdit = useCallback((lead: Lead) => {
    setEditingLead(lead);
    setOpenModal(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setOpenModal(false);
    setEditingLead(null);
  }, []);

  const confirmDelete = useCallback(() => {
    if (deleteConfirmId) {
      deleteMutation.mutate(deleteConfirmId);
    }
  }, [deleteConfirmId, deleteMutation]);

  const exportCSV = () => {
    const headers = ["Name", "Email", "Status", "Source", "Created At"];

    const rows = leads.map((lead) => [
      lead.name,
      lead.email,
      lead.status,
      lead.source,
      new Date(lead.createdAt).toLocaleDateString(),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `leads-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    toast.success("CSV export started");
  };

  const actionsBar = (
    <div className="flex flex-col gap-2 sm:flex-row">
      {isAdmin && (
        <Button
          variant="secondary"
          onClick={exportCSV}
          disabled={leads.length === 0}
        >
          <Download className="h-4 w-4" />
          Export
        </Button>
      )}
      {isAdmin && (
        <Button variant="primary" onClick={() => setOpenModal(true)}>
          <Plus className="h-4 w-4" />
          Add lead
        </Button>
      )}
    </div>
  );

  return (
    <DashboardLayout
      title="Leads"
      subtitle={`Backend role: ${user?.role ?? "unknown"} | ${totalLeads} records`}
      actions={actionsBar}
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total leads" value={totalLeads} />
        <MetricCard label="Current page" value={leads.length} />
        <MetricCard label="Qualified" value={qualifiedLeads} />
        <MetricCard label="New intake" value={newLeads} />
      </div>

      <div className="mt-6">
        <Filters
          search={search}
          setSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          status={status}
          setStatus={(value) => {
            setStatus(value);
            setPage(1);
          }}
          source={source}
          setSource={(value) => {
            setSource(value);
            setPage(1);
          }}
        />
      </div>

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <EmptyState
          title="Unable to load leads"
          description="The CRM API did not return lead data. Retry once the service is reachable."
          action={{
            label: "Retry",
            onClick: () => queryClient.refetchQueries({ queryKey: ["leads"] }),
            icon: <RotateCcw className="h-4 w-4" />,
          }}
        />
      ) : leads.length === 0 ? (
        <EmptyState
          title="No leads found"
          description={
            search || status || source
              ? "Adjust the filters to widen the search."
              : isAdmin
                ? "Add the first lead to start filling the pipeline."
                : "The pipeline is empty right now."
          }
          action={
            isAdmin
              ? {
                  label: "Add lead",
                  onClick: () => setOpenModal(true),
                  icon: <Plus className="h-4 w-4" />,
                }
              : undefined
          }
        />
      ) : (
        <LeadsTable
          leads={memoizedLeads}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

      {totalPages > 1 && (
        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3 sm:flex-row">
          <Button
            variant="secondary"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          >
            Previous
          </Button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(Math.max(page - 3, 0), Math.max(page - 3, 0) + 5)
              .map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`h-9 min-w-9 rounded-lg border px-3 text-sm transition-all ${
                    page === pageNum
                      ? "border-white bg-white text-black"
                      : "border-white/10 bg-white/[0.04] text-white/65 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {pageNum}
                </button>
              ))}
          </div>

          <Button
            variant="secondary"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          >
            Next
          </Button>
        </div>
      )}

      {!isAdmin && (
        <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white/55">
          {isSales
            ? "Sales access can view and edit leads. Add, delete, and export controls are hidden."
            : "Admin-only controls are hidden because your role is supplied by the backend session."}
        </div>
      )}

      {isAdmin && <AdminControls />}

      {openModal && <AddLeadModal lead={editingLead} onClose={closeLeadModal} />}

      <ConfirmationModal
        isOpen={deleteConfirmId !== null}
        title="Delete lead"
        description="This removes the lead from the pipeline permanently."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        isDangerous
        isLoading={deleteMutation.isPending}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirmId(null)}
      />
    </DashboardLayout>
  );
}

function MetricCard({ label, value }: { label: string; value: number }) {
  return (
    <Card variant="glass" className="p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
    </Card>
  );
}

export default DashboardPage;
