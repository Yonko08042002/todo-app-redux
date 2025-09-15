export type Priority = "High" | "Medium" | "Low";

export interface Todo {
  id: string;
  name: string;
  compeleted: boolean;
  priority: Priority;
}
