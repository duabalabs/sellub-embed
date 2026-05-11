// @duabalabs/sellub-embed
// Vanilla JS embed for the Sellub storefront.

export interface SellubEmbedOptions {
  /** DOM element or selector to mount into. */
  target: HTMLElement | string;
  /** Sellub channel token for the tenant. */
  channelToken: string;
  /** Sellub Shop API base URL, e.g. https://api.sellub.com/shop-api */
  apiUrl?: string;
  /** Optional currency override. */
  currency?: string;
}

export interface SellubEmbedHandle {
  destroy(): void;
  refresh(): void;
}

export function mountSellubEmbed(opts: SellubEmbedOptions): SellubEmbedHandle {
  const el =
    typeof opts.target === "string"
      ? (document.querySelector(opts.target) as HTMLElement | null)
      : opts.target;
  if (!el) throw new Error("sellub-embed: target element not found");

  el.innerHTML =
    '<div data-sellub="storefront" style="font:14px system-ui;color:#333;">' +
    'Loading Sellub storefront…' +
    '</div>';

  // Real implementation will lazy-load the storefront bundle and call the
  // Sellub Shop API (${opts.apiUrl}) with X-Vendure-Token = opts.channelToken.
  // Stubbed for the initial publish so consumers can pin against the API.
  void opts.apiUrl;
  void opts.channelToken;
  void opts.currency;

  return {
    destroy() {
      el.innerHTML = "";
    },
    refresh() {
      // no-op in v0.1
    },
  };
}

if (typeof window !== "undefined") {
  (window as unknown as { mountSellubEmbed?: typeof mountSellubEmbed })
    .mountSellubEmbed = mountSellubEmbed;
}
