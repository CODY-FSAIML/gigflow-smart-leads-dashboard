import { memo, useCallback } from "react";
import { Edit3, Trash2 } from "lucide-react";

import { type Lead } from "../types/lead.types";
import { useAuthStore } from "../store/auth.store";
import Card from "./ui/card";
import Button from "./ui/button";

interface Props {
  leads: Lead[];
  onDelete: (id: string) => void;
  onEdit: (lead: Lead) => void;
}

const statusConfig: Record<Lead["status"], { label: string; tone: string }> = {
  new: { label: "New", tone: "bg-white/12 text-white" },
  contacted: { label: "Contacted", tone: "bg-white/8 text-white/75" },
  qualified: { label: "Qualified", tone: "bg-white/16 text-white" },
  lost: { label: "Lost", tone: "bg-black/30 text-white/50" },
};

const sourceLabels: Record<Lead["source"], string> = {
  website: "Website",
  instagram: "Instagram",
  referral: "Referral",
};

const LeadRow = memo(function LeadRow({
  lead,
  onDelete,
  onEdit,
  canEdit,
  canDelete,
}: {
  lead: Lead;
  onDelete: (id: string) => void;
  onEdit: (lead: Lead) => void;
  canEdit: boolean;
  canDelete: boolean;
}) {
  const statusInfo = statusConfig[lead.status];

  const handleDelete = useCallback(() => {
    onDelete(lead._id);
  }, [lead._id, onDelete]);

  const handleEdit = useCallback(() => {
    onEdit(lead);
  }, [lead, onEdit]);

  return (
    <tr className="group border-b border-white/[0.06] transition-colors duration-200 hover:bg-white/[0.045]">
      <td className="min-w-[220px] px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-xs font-semibold text-white/70">
            {lead.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-white">{lead.name}</p>
            <p className="mt-0.5 text-xs text-white/40">
              {new Date(lead.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </td>

      <td className="min-w-[220px] px-4 py-4 text-sm text-white/60">
        {lead.email}
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex items-center rounded-full border border-white/10 px-3 py-1 text-xs font-medium ${statusInfo.tone}`}
        >
          {statusInfo.label}
        </span>
      </td>

      <td className="px-4 py-4 text-sm text-white/60">
        {sourceLabels[lead.source] || lead.source}
      </td>

      <td className="px-4 py-4">
        {canEdit || canDelete ? (
          <div className="flex justify-end gap-2">
            {canEdit && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleEdit}
                aria-label={`Edit ${lead.name}`}
                title="Edit lead"
              >
                <Edit3 className="h-4 w-4" />
              </Button>
            )}
            {canDelete && (
              <Button
                variant="danger"
                size="sm"
                onClick={handleDelete}
                aria-label={`Delete ${lead.name}`}
                title="Delete lead"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ) : (
          <span className="block text-right text-xs uppercase tracking-[0.2em] text-white/30">
            View
          </span>
        )}
      </td>
    </tr>
  );
});

function LeadsTable({ leads, onDelete, onEdit }: Props) {
  const user = useAuthStore((state) => state.user);
  const canEdit = user?.role === "admin" || user?.role === "sales";
  const canDelete = user?.role === "admin";

  return (
    <Card variant="glass" className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.055]">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Lead
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Email
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Source
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <LeadRow
                key={lead._id}
                lead={lead}
                onDelete={onDelete}
                onEdit={onEdit}
                canEdit={canEdit}
                canDelete={canDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default memo(LeadsTable);
