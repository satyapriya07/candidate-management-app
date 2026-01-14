"use client";

import { useState } from "react";
import { CandidateList } from "@/components/candidates/CandidateList";
import { CandidateForm } from "@/components/candidates/CandidateForm";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { Candidate } from "@/types";

export default function Home() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);

  const handleEdit = (candidate: Candidate) => {
    setEditingCandidate(candidate);
    setShowAddForm(true);
  };

  const handleClose = () => {
    setShowAddForm(false);
    setEditingCandidate(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Candidates</h1>
          <p className="text-gray-500 mt-1">Manage your recruitment pipeline.</p>
        </div>
        {!showAddForm && (
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Candidate
          </Button>
        )}
      </div>

      {showAddForm && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-300">
          <CandidateForm
            onClose={handleClose}
            initialData={editingCandidate || undefined}
          />
        </div>
      )}

      <CandidateList onEdit={handleEdit} />
    </div>
  );
}
