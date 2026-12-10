
import { useState } from "react";
import { useFormik } from "formik";
import axios from "axios";

import {
  CalendarDays,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

// Types
import type {
  PublishPostFormProps,
  PublishPostFormValues,
  CreatePostPayload,
  ApiResponse,
  Post,
} from "../../types/post.types";

// Validation
import { postValidationSchema } from "../../validation/postValidationSchema";

// Axios Client

import axiosClient from "../../service/axiosClient,";

const PublishPostForm = ({
  onSuccess,
  onCancel,
}: PublishPostFormProps) => {
  const [successMessage, setSuccessMessage] = useState("");
  const [apiError, setApiError] = useState("");

  const formik = useFormik<PublishPostFormValues>({
    initialValues: {
      content: "",
      scheduledDate: "",
      scheduledTime: "",
    },

    validationSchema: postValidationSchema,

    onSubmit: async (values, { resetForm }) => {
      setApiError("");
      setSuccessMessage("");

      try {
        // Convert date and time into Date object
        const scheduledAt = new Date(
          `${values.scheduledDate}T${values.scheduledTime}`
        );

        // Validate future date and time
        if (
          Number.isNaN(scheduledAt.getTime()) ||
          scheduledAt <= new Date()
        ) {
          setApiError("Please select a future date and time.");
          return;
        }

        // Prepare API payload
        const payload: CreatePostPayload = {
          content: values.content.trim(),
          scheduledAt: scheduledAt.toISOString(),
        };

        // Create Post API
        const response = await axiosClient.post<ApiResponse<Post>>(
          "/posts",
          payload
        );

        const createdPost = response.data.data;

        // Success message
        setSuccessMessage(
          `Post scheduled successfully! ID: ${createdPost.id}`
        );

        // Reset form
        resetForm();

        // Notify parent component
        onSuccess?.();

      } catch (error: unknown) {
        if (axios.isAxiosError<ApiResponse<Post>>(error)) {
          setApiError(
            error.response?.data?.message ||
              error.message ||
              "Unable to schedule post"
          );
        } else {
          setApiError(
            error instanceof Error
              ? error.message
              : "Something went wrong"
          );
        }
      }
    },
  });

  const contentLength = formik.values.content.length;

  return (
    <div className="relative w-full rounded-2xl bg-white p-5 sm:p-8">

      {/* Header */}
      <div className="mb-7 flex items-start justify-between pr-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Create LinkedIn Post
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Write your post and schedule its publishing time.
          </p>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="mb-5 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle2 size={18} />
          {successMessage}
        </div>
      )}

      {/* API Error */}
      {apiError && (
        <div className="mb-5 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          <AlertCircle size={18} />
          {apiError}
        </div>
      )}

      <form
        onSubmit={formik.handleSubmit}
        className="space-y-6"
      >

        {/* Post Content */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Post Content
          </label>

          <textarea
            name="content"
            rows={7}
            placeholder="What would you like to share with your network?"
            value={formik.values.content}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <div className="mt-2 flex justify-between">

            {formik.touched.content && formik.errors.content ? (
              <p className="text-xs text-red-500">
                {formik.errors.content}
              </p>
            ) : (
              <p className="text-xs text-gray-400">
                Minimum 10 characters
              </p>
            )}

            <span className="text-xs text-gray-400">
              {contentLength}/3000
            </span>

          </div>
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Schedule Date */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <CalendarDays size={17} />
              Schedule Date
            </label>

            <input
              type="date"
              name="scheduledDate"
              min={new Date().toLocaleDateString("en-CA")}
              value={formik.values.scheduledDate}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
            />

            {formik.touched.scheduledDate &&
              formik.errors.scheduledDate && (
                <p className="mt-1 text-xs text-red-500">
                  {formik.errors.scheduledDate}
                </p>
              )}
          </div>

          {/* Schedule Time */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Clock size={17} />
              Schedule Time
            </label>

            <input
              type="time"
              name="scheduledTime"
              value={formik.values.scheduledTime}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
            />

            {formik.touched.scheduledTime &&
              formik.errors.scheduledTime && (
                <p className="mt-1 text-xs text-red-500">
                  {formik.errors.scheduledTime}
                </p>
              )}
          </div>

        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

          {/* Cancel Button */}
          <button
            type="button"
            onClick={onCancel}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
          >
            <X size={17} />
            Cancel
          </button>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {formik.isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Scheduling Post...
              </>
            ) : (
              <>
                <Send size={18} />
                Schedule LinkedIn Post
              </>
            )}
          </button>

        </div>

      </form>
    </div>
  );
};

export default PublishPostForm;
