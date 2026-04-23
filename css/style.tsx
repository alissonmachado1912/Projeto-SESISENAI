import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
    justifyContent: 'space-between'
  },

  logoArea: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80
  },

  logoSesi: {
    width: 120,
    height: 50,
    marginRight: 10
  },

  logoSenai: {
    width: 140,
    height: 120
  },

  formulario: {
    marginTop: 40
  },

  label: {
    fontSize: 12,
    color: '#555',
    marginBottom: 5,
    marginTop: 10
  },

  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    marginBottom: 15
  },

  link: {
    color: 'purple',
    textAlign: 'right',
    fontSize: 12,
    marginBottom: 5
  },

  botao: {
    backgroundColor: '#3f51b5',
    padding: 12,
    width: 120,
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginBottom: 40
  },

  textoBotao: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold'
  }
});

export default styles;