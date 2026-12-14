export interface Coupon {
  code: string;
  validUntil: string;
  /** Discount in percent, shown in page titles. */
  discount?: number;
}

export const validCoupons: Record<
  | "blackFriday"
  | "hostingAi"
  | "vpsOn"
  | "vpsSsd"
  | "disk"
  | "mailhosting"
  | "renewal"
  | "domains",
  Coupon
> = {
  blackFriday: {
    code: "BF26",
    validUntil: "6.12.2026",
    discount: 80,
  },
  // Hosting AI² replaced Webhosting, WordPress hosting and WEDOS Website on 14.12.2026
  hostingAi: {
    code: "WAI27A5WQX",
    validUntil: "31.12.2027",
    discount: 30,
  },
  vpsOn: {
    code: "VN261OVUUB",
    validUntil: "31.12.2026",
    discount: 33,
  },
  vpsSsd: {
    code: "VD261L7JYS",
    validUntil: "31.12.2026",
    discount: 25,
  },
  disk: {
    code: "WD261YSHIV",
    validUntil: "31.12.2026",
    discount: 25,
  },
  // Mailhosting AI² Individual only (not valid for Business)
  mailhosting: {
    code: "MAI272SH5M",
    validUntil: "31.12.2027",
    discount: 30,
  },
  renewal: {
    code: "N16PR",
    validUntil: "20.9.2026",
  },
  domains: {
    code: "DM261BOE47",
    validUntil: "31.12.2026",
    discount: 50,
  },
};

// Commented out services for reference:
// "cd": {
//   code: "CD251AST7P",
//   validUntil: "31.12.2025",
// },
