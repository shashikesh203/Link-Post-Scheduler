
export interface PublishPostFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export interface PublishPostFormValues {
  content: string;
  scheduledDate: string;
  scheduledTime: string;
}

export interface CreatePostPayload {
  content: string;
  scheduledAt: string;
}

export interface Post {
  id: string;
  content: string;
  scheduledAt: string;
  status: "SCHEDULED" | "PROCESSING" | "PUBLISHED" | "FAILED";
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}




