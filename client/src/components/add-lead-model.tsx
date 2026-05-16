import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { X } from "lucide-react";

import { createLead, type LeadPayload, updateLead } from "../api/lead.api";
import { useAuthStore } from "../store/auth.store";
import { type Lead } from "../types/lead.types";
import Button from "./ui/button";
import Card from "./ui/card";

interface Props {
  lead?: Lead | null;
  onClose: () => void;
}

const emptyForm: LeadPayload = {
  name: "",
  email: "",
  status: "new",
  source: "website",
};

function AddLeadModal({ lead, onClose }: Props) {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const isEditing = Boolean(lead);
  const isSalesStatusEdit = isEditing && user?.role === "sales";
  const initialForm = useMemo<LeadPayload>(
    () =>
      lead
        ? {
            name: lead.name,
            email: lead.email,
            status: lead.status,
            source: lead.source,
          }
        : emptyForm,
    [lead]
  );

  const [formData, setFormData] = useState<LeadPayload>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadPayload, string>>>(
    {}
  );

  const mutation = useMutation({
    mutationFn: (payload: Partial<LeadPayload>) =>
      lead ? updateLead(lead._id, payload) : createLead(payload as LeadPayload),
    onSuccess: () => {
      toast.success(isEditing ? "Lead updated" : "Lead added");
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      onClose();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to save lead");
    },
  });

  const validate = () => {
    const nextErrors: Partial<Record<keyof LeadPayload, string>> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (isSalesStatusEdit) {
      setErrors(nextErrors);
      return true;
    }

    if (!formData.name.trim()) {
      nextErrors.name = "Lead name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    mutation.mutate(
      isSalesStatusEdit
        ? { status: formData.status }
        : {
            ...formData,
            name: formData.name.trim(),
            email: formData.email.trim(),
          }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl animate-fade-in">
      <Card variant="glass" className="w-full max-w-[460px] p-5 sm:p-6 animate-fade-up">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">
              Lead record
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              {isEditing ? "Edit lead" : "Add lead"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-button"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {!isSalesStatusEdit && (
            <>
              <Field label="Lead name" error={errors.name}>
                <input
                  type="text"
                  placeholder="Avery Stone"
                  className="input-surface"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                />
              </Field>

              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  placeholder="avery@company.com"
                  className="input-surface"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                />
              </Field>
            </>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Status">
              <select
                className="input-surface"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value as Lead["status"],
                  })
                }
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="lost">Lost</option>
              </select>
            </Field>

            {!isSalesStatusEdit && (
              <Field label="Source">
                <select
                  className="input-surface"
                  value={formData.source}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      source: e.target.value as Lead["source"],
                    })
                  }
                >
                  <option value="website">Website</option>
                  <option value="instagram">Instagram</option>
                  <option value="referral">Referral</option>
                </select>
              </Field>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 pt-4 sm:flex-row">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="w-full"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              loading={mutation.isPending}
              className="w-full"
            >
              {isEditing ? "Save changes" : "Add lead"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-white/75">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-white/55">{error}</span>}
    </label>
  );
}

export default AddLeadModal;
