import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
    <section className="space-y-6">
      <SectionTitle title="Simon Fullstack" subtitle="Diário de um desenvolvedor" />

      <p className="text-lg">
        Bem-vindo ao meu espaço pessoal onde compartilho minha rotina, conquistas
        e aprendizados como programador.
      </p>

      <p className="text-gray-700">
        Aqui você encontrará artigos, ferramentas, e futuramente cursos e eBooks
        focados em desenvolvimento e tecnologia.
      </p>
    </section>
  );
}