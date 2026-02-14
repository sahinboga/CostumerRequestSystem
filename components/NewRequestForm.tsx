"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { FileText, AlignLeft, Tag, Send } from "lucide-react";
import type { RootState } from "@/store";
import { useAddRequestMutation } from "@/store/api/requestsApi";
import { showToast } from "@/store/slices/toastSlice";
import type { RequestCategory } from "@/types";
import { getTranslations } from "@/lib/translations";
import { Button } from "@/components/ui/Button";
import { InputWithIcon } from "@/components/ui/InputWithIcon";
import { Label } from "@/components/ui/Label";

export function NewRequestForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [addRequest, { isLoading: isAdding }] = useAddRequestMutation();
  const user = useSelector((state: RootState) => state.auth.user);
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<RequestCategory | "">("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const loading = isAdding;

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => router.push("/"), 2000);
    return () => clearTimeout(timer);
  }, [success, router]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      setSuccess(false);
      const trimmedTitle = title.trim();
      if (!trimmedTitle) {
        setError(t.required);
        return;
      }
      if (!category) {
        setError(t.required);
        return;
      }
      if (!user) return;
      try {
        const now = new Date().toISOString();
        await addRequest({
          id: `req-${Date.now()}`,
          title: trimmedTitle,
          description: description.trim() || "",
          category: category as RequestCategory,
          status: "pending",
          userId: user.id,
          createdAt: now,
          updatedAt: now,
          comments: [],
        }).unwrap();
        setSuccess(true);
        dispatch(showToast({ message: t.requestCreatedSuccess, type: "success" }));
      } catch {
        dispatch(showToast({ message: t.requestCreatedError, type: "error" }));
      }
    },
    [title, description, category, user, t.required, t.requestCreatedSuccess, t.requestCreatedError, addRequest, dispatch]
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="new-request-title" className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          {t.title} *
        </Label>
        <InputWithIcon
          id="new-request-title"
          type="text"
          placeholder={t.titlePlaceholder}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading || success}
          icon={<FileText className="h-5 w-5" />}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="new-request-description" className="flex items-center gap-2">
          <AlignLeft className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          {t.description}
        </Label>
        <textarea
          id="new-request-description"
          rows={4}
          placeholder={t.descriptionPlaceholder}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={loading || success}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder-slate-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="new-request-category" className="flex items-center gap-2">
          <Tag className="h-4 w-4 text-slate-600 dark:text-slate-400" />
          {t.category} *
        </Label>
        <select
          id="new-request-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as RequestCategory | "")}
          disabled={loading || success}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="">—</option>
          <option value="technical">{t.categoryTechnical}</option>
          <option value="billing">{t.categoryBilling}</option>
          <option value="support">{t.categorySupport}</option>
          <option value="other">{t.categoryOther}</option>
        </select>
      </div>
      {success && (
        <p className="text-center text-sm text-emerald-600 dark:text-emerald-400">
          {t.redirecting}
        </p>
      )}
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth disabled={loading || success}>
        {loading ? (
          "..."
        ) : (
          <span className="flex items-center gap-2">
            <Send className="h-4 w-4" />
            {t.submitRequest}
          </span>
        )}
      </Button>
    </form>
  );
}
