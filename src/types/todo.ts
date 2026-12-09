export interface TodoImage {
  id: number;
  url: string;
}

export interface TodoOwner {
  id: number;
  name: string;
}

export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
  userId: number;
  owner: TodoOwner;
  images: TodoImage[];
}

export interface TodosResponse {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}