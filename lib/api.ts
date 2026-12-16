export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export function getGithubLoginUrl(): string {
  return `${API_BASE_URL}/oauth2/authorization/github`;
}
