export async function getResponseErrorKey(response: Response) {
  const payload = (await response.json().catch(() => null)) as { error?: unknown } | null;
  return typeof payload?.error === "string" ? `errors.${payload.error}` : "errors.generic";
}
