export type Project = {
  id: string;
  name: string;
  color: string; // khóa màu, ví dụ "berry_red"
  position: number;
  createdAt: string;
};

export type ProjectInput = { name: string; color?: string };
