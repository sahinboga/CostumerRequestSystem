import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Request, RequestComment, RequestStatus } from "@/types";
import { API_BASE_URL } from "@/lib/api";

export const requestsApi = createApi({
  reducerPath: "requestsApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${API_BASE_URL}` }),
  tagTypes: ["Requests", "Request"],
  endpoints: (builder) => ({
    getRequests: builder.query<Request[], void>({
      query: () => "/requests",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Request" as const, id })),
              { type: "Requests", id: "LIST" },
            ]
          : [{ type: "Requests", id: "LIST" }],
    }),
    getRequestById: builder.query<Request, string>({
      query: (id) => `/requests/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Request", id }],
    }),
    addRequest: builder.mutation<Request, Omit<Request, "comments"> & { comments?: RequestComment[] }>({
      query: (body) => ({
        url: "/requests",
        method: "POST",
        body: { ...body, comments: body.comments ?? [] },
      }),
      invalidatesTags: [{ type: "Requests", id: "LIST" }],
    }),
    updateRequest: builder.mutation<Request, Request>({
      query: ({ id, ...body }) => ({
        url: `/requests/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Request", id },
        { type: "Requests", id: "LIST" },
      ],
    }),
    addComment: builder.mutation<
      Request,
      { requestId: string; request: Request; comment: RequestComment }
    >({
      query: ({ requestId, request, comment }) => {
        const comments = [...(request.comments ?? []), comment];
        return {
          url: `/requests/${requestId}`,
          method: "PATCH",
          body: { comments, updatedAt: new Date().toISOString() },
        };
      },
      invalidatesTags: (_result, _error, { requestId }) => [
        { type: "Request", id: requestId },
        { type: "Requests", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetRequestsQuery,
  useGetRequestByIdQuery,
  useAddRequestMutation,
  useUpdateRequestMutation,
  useAddCommentMutation,
} = requestsApi;
