import { prisma } from "./prisma";

export type SectionKey =
  | "directory"
  | "trade-board"
  | "trade-hub"
  | "seminars"
  | "news"
  | "vault";

export type AccessMode = "PUBLIC" | "TEASER" | "MEMBERS_ONLY";

export interface SectionPolicy {
  key: SectionKey;
  labelEn: string;
  labelTr: string;
  descriptionEn: string;
  descriptionTr: string;
  routePath: string;
  accessMode: AccessMode;
}

export const DEFAULT_SECTION_POLICIES: SectionPolicy[] = [
  {
    key: "directory",
    labelEn: "Member Directory",
    labelTr: "Üye Rehberi",
    descriptionEn:
      "Verified Queensland & Turkish business profiles, industries, and links.",
    descriptionTr:
      "Doğrulanmış Queensland ve Türk işletme profilleri, sektörler ve bağlantılar.",
    routePath: "/directory",
    accessMode: "PUBLIC",
  },
  {
    key: "trade-board",
    labelEn: "Trade & Partnership Board",
    labelTr: "Ticaret ve Ortaklık Panosu",
    descriptionEn:
      "Bilateral export, import, joint venture, and B2B procurement listings.",
    descriptionTr:
      "İkili ihracat, ithalat, ortak girişim ve B2B tedarik ilanları.",
    routePath: "/trade-board",
    accessMode: "TEASER",
  },
  {
    key: "trade-hub",
    labelEn: "QLD ↔ Türkiye Trade Hub",
    labelTr: "QLD ↔ Türkiye Ticaret Merkezi",
    descriptionEn:
      "Brisbane 2032 procurement roadmap, import/export compliance checklists & QLD grants tracker.",
    descriptionTr:
      "Brisbane 2032 ihale yol haritası, ithalat/ihracat kontrol listeleri ve QLD hibe takipçisi.",
    routePath: "/trade-hub",
    accessMode: "PUBLIC",
  },
  {
    key: "seminars",
    labelEn: "Seminars & Events",
    labelTr: "Seminerler ve Etkinlikler",
    descriptionEn:
      "Executive trainings, bilingual briefings, seat availability, and online RSVP.",
    descriptionTr:
      "Yönetici eğitimleri, çift dilli brifingler, kontenjan durumu ve çevrimiçi kayıt.",
    routePath: "/seminars",
    accessMode: "PUBLIC",
  },
  {
    key: "news",
    labelEn: "News & Trade Dispatch",
    labelTr: "Haberler ve Ticaret Bülteni",
    descriptionEn:
      "Chamber announcements, delegation recaps, and bilateral policy updates.",
    descriptionTr:
      "Oda duyuruları, heyet özetleri ve ikili ticaret politikası güncellemeleri.",
    routePath: "/news",
    accessMode: "PUBLIC",
  },
  {
    key: "vault",
    labelEn: "Members-Only Vault",
    labelTr: "Üyelere Özel Kasa",
    descriptionEn:
      "Seminar slides & recordings, vetted advisor panel, M2M perks & Chamber visa/support desk.",
    descriptionTr:
      "Seminer sunumları ve kayıtları, onaylı danışman paneli, üye avantajları ve Oda destek masası.",
    routePath: "/portal?tab=vault",
    accessMode: "MEMBERS_ONLY",
  },
];

export function isValidAccessMode(value: string): value is AccessMode {
  return value === "PUBLIC" || value === "TEASER" || value === "MEMBERS_ONLY";
}

export function isValidSectionKey(value: string): value is SectionKey {
  return DEFAULT_SECTION_POLICIES.some((p) => p.key === value);
}

export function isActiveMember(
  user: { role?: string | null; membershipStatus?: string | null } | null | undefined
): boolean {
  if (!user) return false;
  return user.role === "ADMIN" || user.membershipStatus === "ACTIVE";
}

export async function getAllSectionPolicies(): Promise<SectionPolicy[]> {
  try {
    const rows = await prisma.sectionAccessPolicy.findMany();
    const byKey = new Map(rows.map((r) => [r.key, r]));

    return DEFAULT_SECTION_POLICIES.map((def) => {
      const row = byKey.get(def.key);
      if (!row) return def;
      const mode: AccessMode =
        def.key === "vault"
          ? "MEMBERS_ONLY"
          : isValidAccessMode(row.accessMode)
          ? row.accessMode
          : def.accessMode;
      return {
        key: def.key,
        labelEn: row.labelEn || def.labelEn,
        labelTr: row.labelTr || def.labelTr,
        descriptionEn: row.descriptionEn || def.descriptionEn,
        descriptionTr: row.descriptionTr || def.descriptionTr,
        routePath: row.routePath || def.routePath,
        accessMode: mode,
      };
    });
  } catch {
    return DEFAULT_SECTION_POLICIES;
  }
}

export async function getSectionPolicy(key: SectionKey): Promise<SectionPolicy> {
  const all = await getAllSectionPolicies();
  return (
    all.find((p) => p.key === key) ??
    DEFAULT_SECTION_POLICIES.find((p) => p.key === key)!
  );
}

export async function getSectionAccessMode(key: SectionKey): Promise<AccessMode> {
  const policy = await getSectionPolicy(key);
  return policy.accessMode;
}
