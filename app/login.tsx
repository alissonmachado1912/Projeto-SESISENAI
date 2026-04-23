import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import styles from '../css/style';

export default function Login() {
  return (
    <View style={styles.container}>

      <View style={styles.logoArea}>
        <Image
          source={require('../assets/sesi.png')}
          style={styles.logoSesi}
        />

        <Image
          source={require('../assets/senai.png')}
          style={styles.logoSenai}
        />
      </View>

      <View style={styles.formulario}>
        <Text style={styles.label}>LOGIN:</Text>
        <TextInput
          placeholder="Insira seu CPF"
          style={styles.input}
        />

        <Text style={styles.label}>SENHA:</Text>
        <TextInput
          placeholder="Insira sua senha"
          style={styles.input}
          secureTextEntry={true}
        />

        <Text style={styles.link}>cadastrar</Text>
        <Text style={styles.link}>esqueci a senha</Text>
      </View>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}>ENTRAR</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}