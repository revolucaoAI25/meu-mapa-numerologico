import { Legal } from '@/components/Legal';

export const metadata = { title: 'Privacidade · Casa dos Números' };

export default function Page() {
  return (
    <Legal
      titulo="Política de privacidade"
      itens={[
        ['Dados do quiz', 'Seu nome, data de nascimento e respostas são usados só para calcular a sua leitura. Durante o quiz, eles ficam guardados neste aparelho. Não usamos esses dados para outra finalidade.'],
        ['Na compra', 'Para ligar a compra à sua leitura, um código com o nome, a data e as respostas vai junto no link do checkout. A plataforma de pagamento (Kiwify) recebe também seu nome e e-mail para processar o pedido e enviar o acesso.'],
        ['Medição de anúncios', 'Usamos ferramentas de medição (como o Pixel da Meta e a Utmify) para saber de qual anúncio veio a visita e a venda. Não enviamos a elas suas respostas nem sua data de nascimento.'],
        ['Seus direitos', 'Você pode pedir a qualquer momento a exclusão dos seus dados escrevendo para o contato de suporte.'],
      ]}
    />
  );
}
