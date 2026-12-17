import React from "react";
import { getCurrentUser } from "@/lib/auth";
import {
  getSectionPolicy,
  isActiveMember,
  SectionKey,
} from "@/lib/accessControl";
import { MemberGateLockView } from "./MemberGateLockView";

interface MemberGateProps {
  sectionKey: SectionKey;
  titleEn: string;
  titleTr: string;
  subtitleEn: string;
  subtitleTr: string;
  heroImages: string[];
  children: React.ReactNode;
}

export async function MemberGate({
  sectionKey,
  titleEn,
  titleTr,
  subtitleEn,
  subtitleTr,
  heroImages,
  children,
}: MemberGateProps) {
  const [user, policy] = await Promise.all([
    getCurrentUser(),
    getSectionPolicy(sectionKey),
  ]);

  if (policy.accessMode === "MEMBERS_ONLY" && !isActiveMember(user)) {
    return (
      <MemberGateLockView
        titleEn={titleEn}
        titleTr={titleTr}
        subtitleEn={subtitleEn}
        subtitleTr={subtitleTr}
        heroImages={heroImages}
        routePath={policy.routePath}
        membershipStatus={user?.membershipStatus ?? null}
        isSignedIn={Boolean(user)}
      />
    );
  }

  return <>{children}</>;
}
