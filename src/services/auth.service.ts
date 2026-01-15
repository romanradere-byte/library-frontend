type User = {
  name: string;
  email: string;
  password: string;
};

const USERS_KEY = "elib_users";
const CURRENT_KEY = "elib_current_user";

function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function registerUser(name: string, email: string, password: string) {
  const users = getUsers();

  if (users.some((u) => u.email === email)) {
    throw new Error("Користувач з таким email вже існує");
  }

  const user: User = { name, email, password };
  users.push(user);
  saveUsers(users);

  localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
}

export function loginUser(email: string, password: string) {
  const users = getUsers();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error("Неправильний email або пароль");
  }

  localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_KEY);
}

export function getCurrentUser(): Omit<User, "password"> | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(CURRENT_KEY);
  if (!raw) return null;

  const { password, ...user } = JSON.parse(raw);
  return user;
}
