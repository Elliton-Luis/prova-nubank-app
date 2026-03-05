import {Image, StyleSheet, View, TextInput} from "react-native"

export function Busca(){
  return(
    <View style={styles.container}>
        <TextInput style={styles.busca} placeholder="Procurar..." />
    </View>
    )
}

const styles = StyleSheet.create({
    container: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  busca: {
    borderColor:'#ffff',
    borderWidth: 1,
    width: 470,
    height: 40,
    borderRadius: 10,
    marginBottom: 30,
    color: '#FFF',
    padding: 10
  },
})