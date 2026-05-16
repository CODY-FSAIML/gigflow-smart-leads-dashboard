import { useState } from "react";
import { AlertTriangle } from "lucide-react";

import Button from "./button";
import Card from "./card";

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
  isDangerous?: boolean;
  isLoading?: boolean;
}

export default function ConfirmationModal({
  isOpen,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  isDangerous = false,
  isLoading = false,
}: ConfirmationModalProps) {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl animate-fade-in">
      <Card variant="glass" className="w-full max-w-sm p-6 animate-fade-up">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-white/70">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h2 className="mb-2 text-xl font-semibold text-white">{title}</h2>
        <p className="mb-6 text-sm leading-6 text-white/55">{description}</p>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onCancel} disabled={loading || isLoading}>
            {cancelLabel}
          </Button>
          <Button
            variant={isDangerous ? "danger" : "primary"}
            onClick={handleConfirm}
            loading={loading || isLoading}
          >
            {confirmLabel}
          </Button>
        </div>
      </Card>
    </div>
  );
}
