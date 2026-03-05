import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native';

import { Topo } from "./components/Topo";

import { Busca } from "./components/Busca";

export default function App() {
  return (

    <View style={styles.container}>

      <Topo/>

      <Busca />

      <View style={styles.card}>
        <Text style={styles.titulo}>Cartão de crédito</Text>
        <Text style={styles.subtitulo}>Fatura</Text>
        <Text style={styles.valor}>R$ 1.500,00</Text>
        <TouchableOpacity style={styles.botaoPagar}>Pagar fatura</TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.tituloConta}>Conta</Text>
        <Text style={styles.subtituloConta}>Saldo disponível</Text>
        <Text style={styles.valorConta}>R$ 300,00</Text>
        <TouchableOpacity style={styles.botaoTransferir}>Transferir</TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cartoes}>Meus cartões</TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#8B03BB',
    padding: 15
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    width: 460,
    height: 190,
    padding: 15,
    marginBottom: 30
  },
  titulo: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 5
  },
  subtitulo: {
    marginBottom: 10
  },
  valor: {
    fontSize: 30,
    fontWeight: 700,
    marginBottom: 30,
    color: '#0099cc'
  },
  botaoPagar: {
    fontSize: 18,
    width: '40%',
    color: '#8B03BB',
    borderWidth: 1,
    borderColor: '#8B03BB',
    paddingVertical: 5,
    borderRadius: 30,
    textAlign: 'center'
  },
  tituloConta: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 5
  },
  subtituloConta: {
    marginBottom: 10
  },
  valorConta: {
    fontSize: 30,
    fontWeight: 700,
    marginBottom: 30,
  },
  botaoTransferir: {
    fontSize: 18,
    width: '40%',
    color: '#8B03BB',
    paddingVertical: 5,
    textAlign: 'center',
    borderColor: '#8B03BB',
    borderRadius: 30,
    borderWidth: 1,
  },
  cartoes: {
    backgroundColor: '#0099cc',
    height: 50,
    borderRadius: 30,
    color: '#FFF',
    textAlign: 'center',
    padding: 15,
    fontSize: 20,
    fontWeight: 600
  }
});
