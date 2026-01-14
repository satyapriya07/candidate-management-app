"use client";

import { useState } from "react";
import { useCandidates } from "@/context/CandidateContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Plus, X } from "lucide-react";

export function CandidateForm({
    initialData,
    onClose,
}: {
    initialData?: { id: string; name: string; email: string; role: string };
    onClose?: () => void;
}) {
    const { addCandidate, updateCandidate } = useCandidates();
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        email: initialData?.email || "",
        role: initialData?.role || "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }
        if (!formData.role.trim()) newErrors.role = "Role is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);
        // Simulate network delay for UX
        setTimeout(() => {
            if (initialData) {
                updateCandidate(initialData.id, formData);
            } else {
                addCandidate(formData);
            }
            if (!initialData) {
                setFormData({ name: "", email: "", role: "" });
            }
            setIsSubmitting(false);
            onClose?.();
        }, 500);
    };

    return (
        <Card className="mb-8 border-blue-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-blue-50/50">
                <CardTitle className="text-blue-900">
                    {initialData ? "Edit Candidate" : "Add New Candidate"}
                </CardTitle>
                {onClose && (
                    <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0 rounded-full">
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </CardHeader>
            <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <Input
                            label="Full Name"
                            placeholder="e.g. Jane Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            error={errors.name}
                        />
                        <Input
                            label="Email Address"
                            placeholder="e.g. jane@example.com"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            error={errors.email}
                        />
                    </div>
                    <Input
                        label="Role / Position"
                        placeholder="e.g. Senior Frontend Engineer"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        error={errors.role}
                    />
                    <div className="flex justify-end gap-3 pt-2">
                        {onClose && (
                            <Button type="button" variant="ghost" onClick={onClose}>
                                Cancel
                            </Button>
                        )}
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting
                                ? initialData
                                    ? "Updating..."
                                    : "Adding..."
                                : initialData
                                    ? "Update Candidate"
                                    : "Add Candidate"}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
