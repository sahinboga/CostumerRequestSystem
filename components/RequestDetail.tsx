"use client";

import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FileText,
  Tag,
  CalendarClock,
  AlignLeft,
  Settings2,
  MessageSquare,
  User,
  Send,
  Clock,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import type { RootState } from "@/store";
import {
  useUpdateRequestMutation,
  useAddCommentMutation,
} from "@/store/api/requestsApi";
import { showToast } from "@/store/slices/toastSlice";
import type { Request, RequestStatus } from "@/types";
import { getTranslations } from "@/lib/translations";
import { getCategoryLabel, getStatusLabel } from "@/lib/requestLabels";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";

function formatDate(iso: string, locale: string): string {
  try {
    return new Date(iso).toLocaleDateString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function StatusIcon({ status }: { status: RequestStatus }) {
  switch (status) {
    case "pending":
      return <Clock className="h-4 w-4" />;
    case "in_progress":
      return <Loader2 className="h-4 w-4" />;
    case "resolved":
      return <CheckCircle2 className="h-4 w-4" />;
    case "rejected":
      return <XCircle className="h-4 w-4" />;
    default:
      return <Clock className="h-4 w-4" />;
  }
}

interface RequestDetailProps {
  request: Request;
}

export function RequestDetail({ request }: RequestDetailProps) {
  const dispatch = useDispatch();
  const [updateRequest, { isLoading: isUpdating }] = useUpdateRequestMutation();
  const [addCommentMutation, { isLoading: isAddingComment }] =
    useAddCommentMutation();
  const language = useSelector((state: RootState) => state.locale.language);
  const user = useSelector((state: RootState) => state.auth.user);
  const t = getTranslations(language);
  const locale = language === "tr" ? "tr-TR" : "en-GB";
  const isAdmin = user?.role === "admin";

  const comments = request.comments ?? [];

  const [statusEdit, setStatusEdit] = useState<RequestStatus>(request.status);
  const [commentText, setCommentText] = useState("");
  const sendingComment = isAddingComment;

  const handleSaveStatus = useCallback(async () => {
    if (request.status === statusEdit) return;
    try {
      await updateRequest({
        ...request,
        status: statusEdit,
        updatedAt: new Date().toISOString(),
      }).unwrap();
      dispatch(showToast({ message: t.statusUpdatedSuccess, type: "success" }));
    } catch {
      dispatch(showToast({ message: t.statusUpdatedError, type: "error" }));
    }
  }, [updateRequest, request, statusEdit, dispatch, t.statusUpdatedSuccess, t.statusUpdatedError]);

  const handleAddComment = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const text = commentText.trim();
      if (!text || !user) return;
      try {
        const comment = {
          id: `comment-${Date.now()}`,
          requestId: request.id,
          userId: user.id,
          userName: user.name,
          text,
          createdAt: new Date().toISOString(),
        };
        await addCommentMutation({
          requestId: request.id,
          request,
          comment,
        }).unwrap();
        setCommentText("");
      } catch {
        // Hata durumunda kullanıcıya bilgi verilebilir
      }
    },
    [commentText, user, request, addCommentMutation]
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-600">
              <FileText className="h-6 w-6 text-slate-600 dark:text-slate-300" />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {request.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Tag className="h-4 w-4" />
                  {getCategoryLabel(request.category, language)}
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarClock className="h-4 w-4" />
                  {t.createdAt}: {formatDate(request.createdAt, locale)}
                </span>
                {request.updatedAt !== request.createdAt && (
                  <span className="flex items-center gap-1.5">
                    <CalendarClock className="h-4 w-4" />
                    {t.updatedAt}: {formatDate(request.updatedAt, locale)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium"
            style={{
              backgroundColor:
                request.status === "resolved"
                  ? "rgb(34 197 94 / 0.2)"
                  : request.status === "rejected"
                    ? "rgb(239 68 68 / 0.2)"
                    : request.status === "in_progress"
                      ? "rgb(59 130 246 / 0.2)"
                      : "rgb(148 163 184 / 0.3)",
              color:
                request.status === "resolved"
                  ? "rgb(22 163 74)"
                  : request.status === "rejected"
                    ? "rgb(220 38 38)"
                    : request.status === "in_progress"
                      ? "rgb(37 99 235)"
                      : "rgb(71 85 105)",
            }}
          >
            <StatusIcon status={request.status} />
            {getStatusLabel(request.status, language)}
          </span>
        </div>
        {request.description && (
          <div className="mt-4 flex gap-3 rounded-lg border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-600 dark:bg-slate-800/30">
            <AlignLeft className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
            <p className="text-slate-700 dark:text-slate-300">{request.description}</p>
          </div>
        )}

        {isAdmin && (
          <div className="mt-6 flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800/50">
            <Settings2 className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
            <div className="flex-1">
              <Label className="mb-2 block">{t.updateStatus}</Label>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={statusEdit}
                  onChange={(e) => setStatusEdit(e.target.value as RequestStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="pending">{t.statusPending}</option>
                  <option value="in_progress">{t.statusInProgress}</option>
                  <option value="resolved">{t.statusResolved}</option>
                  <option value="rejected">{t.statusRejected}</option>
                </select>
                <Button
                  type="button"
                  onClick={handleSaveStatus}
                  disabled={statusEdit === request.status || isUpdating}
                >
                  {isUpdating ? "..." : t.saveStatus}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
          <MessageSquare className="h-5 w-5 text-slate-600 dark:text-slate-400" />
          {t.comments}
        </h2>
        <ul className="mt-4 flex flex-col gap-4">
          {comments.length === 0 ? (
            <li className="flex flex-col items-center gap-2 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              <MessageSquare className="h-10 w-10 opacity-40" />
              {t.noComments}
            </li>
          ) : (
            comments.map((c) => (
              <li
                key={c.id}
                className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-4 dark:border-slate-600 dark:bg-slate-800/50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-600">
                  <User className="h-4 w-4 text-slate-600 dark:text-slate-300" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {c.userName}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <CalendarClock className="h-3 w-3" />
                      {formatDate(c.createdAt, locale)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{c.text}</p>
                </div>
              </li>
            ))
          )}
        </ul>
        <form onSubmit={handleAddComment} className="mt-6 flex flex-col gap-3">
          <Label htmlFor="comment-text" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            {t.addComment}
          </Label>
          <textarea
            id="comment-text"
            rows={3}
            placeholder={t.commentPlaceholder}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={sendingComment}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder-slate-500 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-400"
          />
          <Button type="submit" disabled={sendingComment || !commentText.trim()}>
            {sendingComment ? (
              "..."
            ) : (
              <span className="flex items-center gap-2">
                <Send className="h-4 w-4" />
                {t.sendComment}
              </span>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
