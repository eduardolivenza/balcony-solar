// Affiliate networks and merchants (data/affiliate-networks.yaml, data/affiliate-merchants.yaml).
// Product offers keep plain shop URLs. An offer with `merchant: <id>` gets a tracked link,
// built from that merchant's deep-link template, once the network is joined and the
// template is filled in. Until then the plain URL is used, so nothing breaks.
import { z } from "astro/zod";

const httpsUrl = z.string().regex(/^https:\/\//, "must start with https://");

export const networkSchema = z
  .strictObject({
    name: z.string().min(1),
    /** true once the publisher account is approved. */
    joined: z.boolean(),
    /** The network's privacy policy; linked from our privacy page once joined. */
    privacyUrl: httpsUrl.optional(),
  })
  .refine((n) => !n.joined || n.privacyUrl, {
    message: "privacyUrl is required once joined (Awin's terms require linking it from our privacy policy)",
  });

export const merchantSchema = z
  .strictObject({
  /** Display name, for documentation only. */
  name: z.string().min(1),
  /** Key in data/affiliate-networks.yaml. */
  network: z.string().min(1),
  /**
   * Deep-link template copied from the network dashboard, with the product URL
   * replaced by {url} (it is inserted URL-encoded). Empty until approved.
   */
  deeplink: httpsUrl
    .refine((s) => s.includes("{url}"), "must contain {url} where the product URL goes")
    .optional(),
  /**
   * Query parameters added to the product URL instead of a deep-link template,
   * for programs that track this way (Amazon: { tag: "yourtag-21" }).
   */
  params: z.record(z.string().min(1), z.string().min(1)).optional(),
})
  .refine((m) => !(m.deeplink && m.params), { message: "use either deeplink or params, not both" });

export type Network = z.infer<typeof networkSchema> & { id: string };
export type Merchant = z.infer<typeof merchantSchema> & { id: string };

/** Tracked link for `url`, or `url` itself if the merchant isn't ready. */
export function trackedUrl(url: string, merchant: Merchant | undefined, network: Network | undefined): string {
  if (!merchant || !network?.joined) return url;
  if (merchant.deeplink) return merchant.deeplink.replace("{url}", encodeURIComponent(url));
  if (merchant.params) {
    const u = new URL(url);
    for (const [key, value] of Object.entries(merchant.params)) u.searchParams.set(key, value);
    return u.toString();
  }
  return url;
}
