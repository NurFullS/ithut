export type User = {
  id: number;
  username: string;
  surname: string;
  email: string;
  avatarUrl: string;
  fileName: string;
  role: string;
};

export type Post = {
  id: number; // или string, если id приходит как строка
  title: string;
  description: string;
  category: string;
  fileName: string;
  postUrl: string;
  user: User; // вот здесь вложенный объект
};
