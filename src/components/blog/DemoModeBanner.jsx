import { isDemoMode } from "@/lib/webbyblog";

export default function DemoModeBanner() {
  if (!isDemoMode()) return null;

  return (
  <>
  </>
  );
}
