import { pageMeta } from "@/lib/seo";
import { SimplePage } from "@/components/SimplePage";

export const metadata = pageMeta({
  title: "Medical Disclaimer",
  description: "Eve’s Sisters publishes general wellness education. It is not medical advice, diagnosis or treatment.",
  path: "/disclaimer",
});

export default function Disclaimer() {
  return (
    <SimplePage eyebrow="Important" title="Medical Disclaimer">
      <h2>This is education, not medical advice</h2>
      <p>Everything published by Eve’s Sisters, on this site and in our emails, is general wellness education. It is not medical advice, diagnosis or treatment, and it does not create a clinician–patient relationship. It cannot account for your history, your medications, your labs or your circumstances.</p>
      <h2>Always involve a qualified clinician</h2>
      <p>Speak with a licensed healthcare professional before starting, stopping or changing any medication, supplement, hormone therapy, diet or exercise program. If you have a diagnosed condition or are pregnant or breastfeeding, that conversation matters even more.</p>
      <h2>In an emergency</h2>
      <p>Never delay seeking care or disregard professional medical advice because of something you read here. If you think you may be experiencing a medical emergency, call 911 or your local emergency services immediately.</p>
      <h2>On evidence and change</h2>
      <p>We work from the best available evidence at the time of writing and say plainly when a question is unsettled. Science moves; older articles may not reflect current consensus, and we do not guarantee that any information here is complete or current.</p>
      <h2>No outcome is promised</h2>
      <p>Individual experiences vary. Nothing on this site should be read as a promise of a particular health, weight or appearance outcome.</p>
      <h2>Products and partners</h2>
      <p>Mentions of products, brands or services are for education and are not endorsements of their suitability for you. Where we earn money from a link, we say so.</p>
    </SimplePage>
  );
}
