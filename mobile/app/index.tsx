// CODIGO PRIMEIRA TELA DO APP ONDE ECOLHE COMO DESEJA ACESSAR
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function IndexScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>SISTEMA DE AGENDAMENTO</Text>
      </View>

      {/* IMAGEM */}
      <View style={styles.containerImagem}>
        <Image
          source={require('@/assets/images/logo-barbearia.png')}
          style={styles.imagemCircular}
          resizeMode="cover"
        />
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push('/cliente')}
        >
          <Text style={styles.textoBotao}>FAÇA SEU AGENDAMENTO</Text>
        </TouchableOpacity>

        <View style={styles.containerAdminLink}>
          <Text style={styles.textoAdminInfo}>Entrar Como Administrador?</Text>

          <TouchableOpacity
            style={styles.botaoAdminCompacto}
            onPress={() => router.push('/admin')}
          >
            <Text style={styles.textoBotaoAdminCompacto}>ACESSAR</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

// ============================================================================

const styles = StyleSheet.create({

  containerImagem: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 40,
  },

  imagemCircular: {
    width: 210,
    height: 210,
    borderRadius: 105,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  header: {
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomColor: '#2D2D2D',
    marginBottom: 20,
    marginTop: 150,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D4AF37',
    letterSpacing: 1.5,
  },

  content: {
    flex: 1,
    justifyContent: 'flex-start',
    gap: 16,
    marginTop: 60,
  },

  botao: {
    width: '100%',
    backgroundColor: '#D4AF37',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },

  textoBotao: {
    color: '#121212',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  containerAdminLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginTop: 100,
    width: '100%',
  },

  textoAdminInfo: {
    color: '#A0A0A0',
    fontSize: 15,
    flex: 1,
  },

  botaoAdminCompacto: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D4AF37',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignItems: 'center',
  },

  textoBotaoAdminCompacto: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

});