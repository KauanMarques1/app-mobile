import { SafeAreaView, View, Text, FlatList, Image } from 'react-native';

export default function App() {

  const jogos = [
    {
      id: '1',
      nome: 'GTA V',
      empresa: 'Rockstar Games',
      imagem: 'https://cdn2.unrealengine.com/Diesel%2Fproductv2%2Fgrand-theft-auto-v%2Fhome%2FGTAV-premium-edition.jpg'
    },
    {
      id: '2',
      nome: 'Minecraft',
      empresa: 'Mojang',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/27471_IGDB-285x380.jpg'
    },
    {
      id: '3',
      nome: 'Free Fire',
      empresa: 'Garena',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/512953-285x380.jpg'
    },
    {
      id: '4',
      nome: 'Fortnite',
      empresa: 'Epic Games',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/33214-285x380.jpg'
    },
    {
      id: '5',
      nome: 'EA FC 25',
      empresa: 'EA Sports',
      imagem: 'https://upload.wikimedia.org/wikipedia/en/e/e3/EA_Sports_FC_25_Cover.jpg'
    },
    {
      id: '6',
      nome: 'Call of Duty',
      empresa: 'Activision',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/512710-285x380.jpg'
    },
    {
      id: '7',
      nome: 'God of War',
      empresa: 'Santa Monica',
      imagem: 'https://upload.wikimedia.org/wikipedia/en/a/a7/God_of_War_4_cover.jpg'
    },
    {
      id: '8',
      nome: 'Valorant',
      empresa: 'Riot Games',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/516575-285x380.jpg'
    },
    {
      id: '9',
      nome: 'League of Legends',
      empresa: 'Riot Games',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/21779-285x380.jpg'
    },
    {
      id: '10',
      nome: 'Roblox',
      empresa: 'Roblox Corporation',
      imagem: 'https://static-cdn.jtvnw.net/ttv-boxart/460630-285x380.jpg'
    }
  ];

  function renderItem({ item }) {
    return (
      <View
        style={{
          backgroundColor: '#bcd',
          margin: 8,
          padding: 10,
          borderRadius: 10,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >

        <Image
          source={{ uri: item.imagem }}
          style={{
            width: 70,
            height: 70,
            borderRadius: 10,
            marginRight: 15,
          }}
        />

        <View>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 18,
            }}
          >
            {item.nome}
          </Text>

          <Text>{item.empresa}</Text>
        </View>

      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>

      <View
        style={{
          backgroundColor: '#222',
          padding: 20,
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#fff',
          }}
        >
          LISTA DE JOGOS
        </Text>
      </View>

      <FlatList
        data={jogos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      <View
        style={{
          backgroundColor: '#222',
          padding: 15,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff' }}>
          Kauan Marques Mobile
        </Text>
      </View>

    </SafeAreaView>
  );
}