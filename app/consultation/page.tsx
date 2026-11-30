import ConsultationHero from "@/components/consultation/ConsultationHero";
import ConsultationServices from "@/components/consultation/ConsultationService";
import ConsultationProcess from "@/components/consultation/ConsultationProcess";
import ConsultationUnavailable from "@/components/contact/ConsultationUnavailable";

export default function ConsultationPage() {
  return (
    <>
      <ConsultationHero />
      <ConsultationServices />
      <ConsultationProcess />
      <ConsultationUnavailable />
    </>
  );
}