import Container from "@/components/layout/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ConsultationUnavailable() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Project Consultation"
          title="Tell Me About Your Project"
          description="The online consultation form is temporarily unavailable while the platform undergoes infrastructure maintenance."
        />

        <div className="mt-12 rounded-3xl border border-blue-200 bg-blue-50 p-8">
          <h3 className="text-xl font-semibold text-blue-700">
            Consultation Service Update
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            You can still explore my services, engineering
            journal and product case studies. Online consultation
            submissions will resume once maintenance is complete.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            No consultation information is being collected
            through this page at present.
          </p>
        </div>
      </Container>
    </Section>
  );
}
