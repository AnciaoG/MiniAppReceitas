import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Minhas Receitas</Text>

      {/* Receita 1: Bolo de Cenoura */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Bolo_cenoura.jpg')}
        />
        <Text style={styles.title}>Bolo de Cenoura</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 40 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 3 ovos</Text>
        <Text style={styles.text}>• 3 xícaras de farinha de trigo</Text>
        <Text style={styles.text}>• 2 xícaras de chá de açúcar</Text>
        <Text style={styles.text}>• 4 colheres de sopa de margarina</Text>
        <Text style={styles.text}>• 1 ½ xícara de chá de leite</Text>
        <Text style={styles.text}>• 1 colher de sopa bem cheia de fermento em pó</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Batedeira</Text>
        <Text style={styles.text}>• Bule</Text>
        <Text style={styles.text}>• Forma de bolo</Text>
        <Text style={styles.text}>• Espátula</Text>
        <Text style={styles.text}>• Prato de sobremesa</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Bater as claras em neve e reservar.</Text>
        <Text style={styles.text}>2. Misturar gemas, margarina e açúcar até obter massa homogênea.</Text>
        <Text style={styles.text}>3. Acrescentar leite e farinha aos poucos, sem parar de bater.</Text>
        <Text style={styles.text}>4. Incorporar as claras em neve e o fermento.</Text>
        <Text style={styles.text}>5. Despejar a massa em forma untada e enfarinhada.</Text>
        <Text style={styles.text}>6. Assar no forno médio (180°C) por aproximadamente 40 minutos.</Text>
        <Text style={styles.text}>7. Verificar com garfo; se sair limpo, bolo pronto.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Cobertura de chocolate ou brigadeiro opcional.</Text>
        <Text style={styles.text}>• Peneirar a farinha para bolos mais fofos.</Text>
      </View>

      {/* Receita 2: Panqueca Americana */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Panqueca_americana.jpg')}
        />
        <Text style={styles.title}>Panqueca Americana</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 20 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 1 xícara de farinha de trigo</Text>
        <Text style={styles.text}>• 1 xícara de leite</Text>
        <Text style={styles.text}>• 1 ovo</Text>
        <Text style={styles.text}>• 2 colheres de sopa de açúcar</Text>
        <Text style={styles.text}>• 1 colher de sopa de fermento em pó</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Frigideira</Text>
        <Text style={styles.text}>• Fouet ou batedor</Text>
        <Text style={styles.text}>• Espátula</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Misturar farinha, açúcar e fermento.</Text>
        <Text style={styles.text}>2. Acrescentar ovo e leite e bater até massa homogênea.</Text>
        <Text style={styles.text}>3. Aquecer frigideira, colocar massa e assar até dourar dos dois lados.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Sirva com mel, geleia ou frutas.</Text>
      </View>

      {/* Receita 3: Pão Caseiro */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Pao_caseiro.jpg')}
        />
        <Text style={styles.title}>Pão Caseiro</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 1h 30min</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 500g de farinha de trigo</Text>
        <Text style={styles.text}>• 300ml de água morna</Text>
        <Text style={styles.text}>• 10g de fermento biológico seco</Text>
        <Text style={styles.text}>• 1 colher de chá de sal</Text>
        <Text style={styles.text}>• 1 colher de sopa de açúcar</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Tigela grande</Text>
        <Text style={styles.text}>• Colher de pau</Text>
        <Text style={styles.text}>• Forma de pão</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Misturar água, fermento e açúcar e deixar ativar por 10 min.</Text>
        <Text style={styles.text}>2. Acrescentar farinha e sal, sovar até massa lisa.</Text>
        <Text style={styles.text}>3. Deixar crescer 1 hora em local morno.</Text>
        <Text style={styles.text}>4. Modelar e colocar na forma.</Text>
        <Text style={styles.text}>5. Assar em forno médio por 35 minutos.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Pincele com gema antes de assar para cor dourada.</Text>
      </View>

      {/* Receita 4: Torta de Frango */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Torta_frango.jpg')}
        />
        <Text style={styles.title}>Torta de Frango</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 50 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 2 xícaras de frango cozido e desfiado</Text>
        <Text style={styles.text}>• 1 massa pronta para torta</Text>
        <Text style={styles.text}>• 1/2 xícara de requeijão</Text>
        <Text style={styles.text}>• 1/2 xícara de leite</Text>
        <Text style={styles.text}>• Sal, pimenta e temperos a gosto</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Forma de torta</Text>
        <Text style={styles.text}>• Tigela</Text>
        <Text style={styles.text}>• Colher de pau</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Misturar frango, requeijão, leite e temperos.</Text>
        <Text style={styles.text}>2. Forrar a forma com massa, colocar recheio e cobrir com massa restante.</Text>
        <Text style={styles.text}>3. Assar em forno médio 180°C por 30 minutos.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Pode polvilhar queijo ralado por cima antes de assar.</Text>
      </View>

      {/* Receita 5: Lasanha Bolonhesa */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Lasanha_bolonhesa.jpg')}
        />
        <Text style={styles.title}>Lasanha Bolonhesa</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 1h 10min</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 500g de massa para lasanha</Text>
        <Text style={styles.text}>• 400g de carne moída</Text>
        <Text style={styles.text}>• 1 lata de molho de tomate</Text>
        <Text style={styles.text}>• Queijo mussarela e parmesão a gosto</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Assadeira</Text>
        <Text style={styles.text}>• Panela</Text>
        <Text style={styles.text}>• Colher de pau</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Cozinhar a carne com molho e temperos.</Text>
        <Text style={styles.text}>2. Montar camadas: massa, carne, queijo, repetir.</Text>
        <Text style={styles.text}>3. Cobrir com queijo e levar ao forno 180°C por 30 min.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Deixe descansar 5 minutos antes de cortar.</Text>
      </View>

      {/* Receita 6: Brigadeiro Gourmet */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Brigadeiro_gourmet.jpg')}
        />
        <Text style={styles.title}>Brigadeiro Gourmet</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 20 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 1 lata de leite condensado</Text>
        <Text style={styles.text}>• 2 colheres de sopa de chocolate em pó</Text>
        <Text style={styles.text}>• 1 colher de sopa de manteiga</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Panela</Text>
        <Text style={styles.text}>• Colher de pau</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Misturar todos os ingredientes na panela.</Text>
        <Text style={styles.text}>2. Cozinhar em fogo baixo até desgrudar do fundo.</Text>
        <Text style={styles.text}>3. Deixar esfriar, enrolar e passar no granulado.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Use chocolate meio amargo para sabor intenso.</Text>
      </View>

      {/* Receita 7: Salada Caesar */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Salada_caesar.jpg')}
        />
        <Text style={styles.title}>Salada Caesar</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 15 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• Alface romana</Text>
        <Text style={styles.text}>• Frango grelhado em tiras</Text>
        <Text style={styles.text}>• Croutons</Text>
        <Text style={styles.text}>• Molho Caesar</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Tigela</Text>
        <Text style={styles.text}>• Faca</Text>
        <Text style={styles.text}>• Colher para misturar</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Lavar e cortar a alface.</Text>
        <Text style={styles.text}>2. Grelhar frango e cortar em tiras.</Text>
        <Text style={styles.text}>3. Misturar alface, frango, croutons e molho.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Adicione queijo parmesão ralado para dar sabor.</Text>
      </View>

      {/* Receita 8: Quiche de Legumes */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Quiche_legumes.jpg')}
        />
        <Text style={styles.title}>Quiche de Legumes</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 45 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• Massa pronta para quiche</Text>
        <Text style={styles.text}>• Brócolis, cenoura, abobrinha picados</Text>
        <Text style={styles.text}>• 3 ovos</Text>
        <Text style={styles.text}>• 1 xícara de creme de leite</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Forma de quiche</Text>
        <Text style={styles.text}>• Tigela</Text>
        <Text style={styles.text}>• Fouet</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Pré-assar a massa por 10 minutos.</Text>
        <Text style={styles.text}>2. Misturar ovos, creme e legumes.</Text>
        <Text style={styles.text}>3. Colocar recheio na massa e assar 30 minutos.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Pode adicionar queijo ralado por cima.</Text>
      </View>

      {/* Receita 9: Sorvete Caseiro */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Sorvete_caseiro.jpg')}
        />
        <Text style={styles.title}>Sorvete Caseiro</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 25 minutos + congelamento</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 2 xícaras de creme de leite</Text>
        <Text style={styles.text}>• 1 lata de leite condensado</Text>
        <Text style={styles.text}>• 1 colher de chá de essência de baunilha</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Tigela</Text>
        <Text style={styles.text}>• Fouet</Text>
        <Text style={styles.text}>• Pote para congelar</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Bater creme de leite até firmar.</Text>
        <Text style={styles.text}>2. Misturar leite condensado e baunilha.</Text>
        <Text style={styles.text}>3. Colocar no pote e congelar por 4 horas.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Adicione frutas ou chocolate picado para variações.</Text>
      </View>

      {/* Receita 10: Tapioca Recheada */}
      <View style={styles.card}>
        <Image
            style={styles.image}
            source={require('./assets/Tapioca_recheada.jpg')}
        />
        <Text style={styles.title}>Tapioca Recheada</Text>
        <Text style={styles.subTitle}>Tempo de preparo: 10 minutos</Text>
        <Text style={styles.sectionTitle}>Ingredientes:</Text>
        <Text style={styles.text}>• 4 colheres de sopa de goma de tapioca</Text>
        <Text style={styles.text}>• Recheio a gosto: queijo, frango, doce de leite</Text>
        <Text style={styles.sectionTitle}>Utensílios:</Text>
        <Text style={styles.text}>• Frigideira antiaderente</Text>
        <Text style={styles.text}>• Espátula</Text>
        <Text style={styles.sectionTitle}>Modo de preparo:</Text>
        <Text style={styles.text}>1. Aquecer a frigideira e espalhar a goma de tapioca.</Text>
        <Text style={styles.text}>2. Cozinhar por 1–2 minutos até firmar.</Text>
        <Text style={styles.text}>3. Adicionar recheio e dobrar.</Text>
        <Text style={styles.sectionTitle}>Dicas:</Text>
        <Text style={styles.text}>• Sirva quente para melhor sabor.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
  },
  subTitle: {
    fontSize: 16,
    color: '#cccccc',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffd700',
    marginTop: 10,
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: '#eeeeee',
    marginBottom: 2,
  },
});
