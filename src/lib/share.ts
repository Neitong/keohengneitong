type ShareResult = "shared" | "cancelled" | "unsupported";

/** Opens the device's share menu, where there is one. */
export async function openShareMenu(data: ShareData): Promise<ShareResult> {
  if (!navigator.share) return "unsupported";

  try {
    await navigator.share(data);
    return "shared";
  } catch (error) {
    const closed = error instanceof DOMException && error.name === "AbortError";
    return closed ? "cancelled" : "unsupported";
  }
}
