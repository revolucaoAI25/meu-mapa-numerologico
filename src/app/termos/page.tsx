import { Legal } from '@/components/Legal';

export const metadata = { title: 'Termos de uso · Casa dos Números' };

export default function Page() {
  return (
    <Legal
      titulo="Termos de uso"
      itens={[
        ['O que é o produto', 'O Meu Mapa Numerológico da Prosperidade é uma leitura numerológica digital, calculada a partir do nome completo de nascimento e da data informados por você, com bônus de prática. É um material de autoconhecimento com base simbólica.'],
        ['O que ele não é', 'A numerologia não é ciência e não prevê acontecimentos. O conteúdo não substitui orientação profissional financeira, jurídica, médica ou psicológica, e nenhuma decisão importante deve ser tomada só com base nele.'],
        ['Acesso', 'Depois da confirmação do pagamento, o mapa fica disponível no link enviado para o seu e-mail, para leitura no celular e download em PDF. O material é para uso pessoal.'],
        ['Garantia', 'Você tem 7 dias a partir da compra para pedir o reembolso pela plataforma de pagamento, sem precisar justificar.'],
        ['Pagamento', 'O pagamento é único e processado pela Kiwify. Os complementos oferecidos no checkout são opcionais.'],
      ]}
    />
  );
}
