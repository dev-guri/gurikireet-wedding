type ClipboardBrowser = Pick<Navigator, 'clipboard'>;
type ShareBrowser = ClipboardBrowser & Pick<Navigator, 'share'>;
type ShareContent = { title: string; text: string; url: string };

// Browser APIs are accessed only after a guest clicks, never during rendering.
export async function copyGuestText(text: string, browser: ClipboardBrowser = navigator) {
  try {
    if (typeof browser.clipboard?.writeText !== 'function') return false;
    await browser.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function shareGuestLink(data: ShareContent, browser: ShareBrowser = navigator): Promise<'shared' | 'cancelled' | 'copied' | 'manual'> {
  if (typeof browser.share === 'function') {
    try {
      await browser.share(data);
      return 'shared';
    } catch (error) {
      // Cancelling the share sheet must not copy anything to the clipboard.
      if (error && typeof error === 'object' && 'name' in error && error.name === 'AbortError') return 'cancelled';
    }
  }
  return await copyGuestText(data.url, browser) ? 'copied' : 'manual';
}
