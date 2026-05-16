import { Inbox } from "lucide-react";

import Button from "./button";
import Card from "./card";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Card
      variant="glass"
      className="flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg border border-white/10 bg-white/[0.06] text-white/60">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-white/50">
        {description}
      </p>
      {action && (
        <Button variant="primary" onClick={action.onClick} className="mt-6">
          {action.icon}
          {action.label}
        </Button>
      )}
    </Card>
  );
}
