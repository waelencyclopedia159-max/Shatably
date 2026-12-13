import { ButtonLink } from "@/components/ui/Button";
import { ComingSoon } from "@/components/ui/ComingSoon";

export default function NotFound() {
  return (
    <ComingSoon title="الصفحة دي مش موجودة" description="ممكن الرابط اتغيّر أو اتكتب غلط. ارجع للرئيسية وكمّل من هناك.">
      <ButtonLink href="/">رجوع للرئيسية</ButtonLink>
    </ComingSoon>
  );
}
