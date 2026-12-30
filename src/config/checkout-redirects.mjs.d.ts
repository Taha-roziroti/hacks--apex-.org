export declare const CHECKOUT_URLS: {
  readonly apexMain: string;
  readonly cloudDma: string;
  readonly hwidSpoofer: string;
  readonly ugc: string;
  readonly skinChanger: string;
};

export declare const CHECKOUT_PATH_REDIRECTS: ReadonlyMap<string, string>;

export declare function resolveCheckoutPathRedirect(
  pathname: string,
  search?: string,
): string | null;