import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | TalentTribe",
  description: "Learn about TalentTribe's mission to help businesses scale through modern technology and AI.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
