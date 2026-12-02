
import type {
  Employee,
  EmployeeFormData,
  ApiResponse,
  PaginatedResponse,
} from "../types/employee";

const API_URL = import.meta.env.VITE_API_URL;

interface EmployeeListParams {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result as T;
}

export const employeeService = {
  async getEmployees(params: EmployeeListParams = {}) {
    const query = new URLSearchParams();

    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));
    if (params.search) query.set("search", params.search);
    if (params.department) query.set("department", params.department);

    return request<PaginatedResponse<Employee>>(
      `/employees?${query.toString()}`
    );
  },

  async getEmployee(id: number) {
    return request<ApiResponse<Employee>>(`/employees/${id}`);
  },

  async createEmployee(data: EmployeeFormData) {
    return request<ApiResponse<Employee>>("/employees", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async updateEmployee(id: number, data: EmployeeFormData) {
    return request<ApiResponse<Employee>>(`/employees/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  async deleteEmployee(id: number) {
    return request<ApiResponse<null>>(`/employees/${id}`, {
      method: "DELETE",
    });
  },
};
