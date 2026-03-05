import {Image, StyleSheet, View, Text} from "react-native"

export function Topo(){
  return(
    <View style={styles.containerTopo}>
        <Image style={styles.logo} source={require('../assets/nubank-logo-branco.png')} />
        <Text style={styles.nome}> Olá, Felipe Melo</Text>
    </View>
    
    )
}

const styles = StyleSheet.create({
    containerTopo: {
    height: 140,
    width: 470,
    alignItems: 'center',
    justifyContent: 'center'
  },
  logo: {
    width: 120,
    height: 50,
    marginBottom: 20
  },
  nome: {
    fontSize: 15,
    color: '#FFFF',
    alignSelf: 'flex-start',
    fontWeight: 400

  }
})