"use client";

import { useCandidates } from "@/context/CandidateContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Trash2, User, Mail, Briefcase, Pencil } from "lucide-react";

import { Candidate } from "@/types";

interface CandidateListProps {
    onEdit: (candidate: Candidate) => void;
}

export function CandidateList({ onEdit }: CandidateListProps) {
    const { candidates, deleteCandidate } = useCandidates();

    if (candidates.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                <div className="rounded-full bg-blue-50 p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No candidates yet</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by adding a new candidate.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {candidates.map((candidate) => (
                <Card key={candidate.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardHeader className="bg-gray-50/50 pb-4">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                                    {candidate.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <CardTitle className="text-lg">{candidate.name}</CardTitle>
                                    <p className="text-sm text-gray-500">{candidate.role}</p>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Mail className="h-4 w-4" />
                            <span>{candidate.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Briefcase className="h-4 w-4" />
                            <span>{candidate.role}</span>
                        </div>

                        <div className="pt-2 mt-2 border-t flex justify-end gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                onClick={() => onEdit(candidate)}
                            >
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                onClick={() => deleteCandidate(candidate.id)}
                            >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
