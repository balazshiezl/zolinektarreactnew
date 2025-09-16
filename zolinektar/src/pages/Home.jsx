import Hero from "../components/Hero";
import Container from "../components/Container";

export default function Home() {
  return (
    <>
      <Hero />
      <Container>
        <h2 className="text-3xl font-bold mt-10 mb-6">Miért válaszd a ZoliNektárt?</h2>
        <p>
          Friss, tiszta, természetes mézek helyi termelőtől. Közvetlenül a kaptárból az asztalodra.
        </p>
      </Container>
    </>
  );
}
