import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Heading,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import { ContactButton } from "../components/Contact";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero heritage">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Cabelo e barba · Centro" />
          <Photo />
        </div>
      </section>
      <section className="heritage-note section">
        <div className="wrap">
          <p className="eyebrow">Clássico no detalhe</p>
          <h2>Um corte pensado nos acabamentos.</h2>
          <p>
            Consulte as opções de cabelo e barba e converse com a equipe sobre
            o resultado que você procura para a sua visita.
          </p>
        </div>
      </section>
      <section className="heritage-note section">
        <div className="wrap">
          <Heading
            title="Cabelo e barba, do seu jeito."
            description={business.intro}
          />
          <ContactButton>Consultar atendimento</ContactButton>
        </div>
      </section>
      <OfferGrid title="Corte e acabamento" />
      <Steps title="Planeje a visita" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
