import { memo } from "react";
import { Search } from "lucide-react";

import Card from "./ui/card";

interface Props {
  search: string;
  setSearch: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  source: string;
  setSource: (value: string) => void;
}

function Filters({ search, setSearch, status, setStatus, source, setSource }: Props) {
  return (
    <Card variant="glass" className="mb-6 p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[1fr_180px_180px]">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-white/70">
            Search
          </span>
          <div className="relative">
            <Search className="input-icon" />
            <input
              type="text"
              placeholder="Search by name or email"
              className="input-surface input-with-icon"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-white/70">
            Status
          </span>
          <select
            className="input-surface"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="lost">Lost</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-white/70">
            Source
          </span>
          <select
            className="input-surface"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          >
            <option value="">All sources</option>
            <option value="website">Website</option>
            <option value="instagram">Instagram</option>
            <option value="referral">Referral</option>
          </select>
        </label>
      </div>
    </Card>
  );
}

export default memo(Filters);
