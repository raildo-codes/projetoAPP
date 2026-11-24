// CODIGO TELA PAINEL DO CLIENTE
import React, { useState, useCallback } from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '@/constants/config-API';

export default function ClienteHomeScreen() {
  const router = useRouter();

  const [mensagemFila, setMensagemFila] = useState('CONSULTANDO FILA...');

  // Atualiza a fila sempre que o painel do cliente volta a ficar visível.
  useFocusEffect(
    useCallback(() => {
      consultarFila();
    }, [])
  );

const consultarFila = async () => {
  try {
    // Busca o agendamento salvo no celular.
    const dadosArmazenados = await AsyncStorage.getItem('@agendamento_cliente');

    // Consulta a quantidade atual diretamente no servidor.
    const resposta = await fetch(`${API_URL}/fila?atualizacao=${Date.now()}`);

    if (!resposta.ok) {
      throw new Error('Falha ao consultar a fila.');
    }

    const fila = await resposta.json();

    // Se não existe agendamento salvo, mostra o total aguardando.
    if (!dadosArmazenados) {
      setMensagemFila(`${fila.length} PESSOAS AGUARDANDO`);
      return;
    }

    const clienteAtual = JSON.parse(dadosArmazenados);

    // Verifica se o agendamento do cliente ainda está na fila.
    const posicaoIndex = fila.findIndex(
      (item: { id: number }) => item.id === clienteAtual.id
    );

    if (posicaoIndex === -1) {
      setMensagemFila(`${fila.length} PESSOAS AGUARDANDO`);

    } else {
      // A contagem inclui o próprio cliente.
      setMensagemFila(`${fila.length} PESSOAS NA FILA`);
    }

  } catch (error) {
    console.error('Erro ao consultar fila:', error);
    setMensagemFila('FILA INDISPONÍVEL');
  }
};

  return (
    <View style={styles.container}>

      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.titulo}>SEJA BEM-VINDO</Text>
      </View>

      {/* Área de Avisos Dinâmicos */}
      <View style={styles.avisosContainer}>

        <View style={styles.cardAviso}>
          <Text style={styles.avisoTexto}>
            {mensagemFila}
          </Text>
        </View>

      </View>

      {/* BOTÕES DE AÇÃO */}
      <View style={styles.acoesContainer}>

        <TouchableOpacity
          style={styles.botaoPrincipal}
          onPress={() => router.push('/cliente/agendar')}
        >
          <Text style={styles.textoBotao}>AGENDAR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoPrincipal}
          onPress={() => router.push('/cliente/servicos')}
        >
          <Text style={styles.textoBotao}>SERVIÇOS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoPrincipal}
          onPress={() => router.push('/cliente/meus-agendamentos')}
        >
          <Text style={styles.textoBotao}>MEU AGENDAMENTOS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnSair}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.btnSairTexto}>SAIR</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

// =====================================================================================================================================
const styles = StyleSheet.create({

  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 32,
  },

  header: {
    alignItems: 'center',
    marginTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D2D',
    paddingBottom: 16,
  },

  titulo: {
    fontSize: 16,
    color: '#E0E0E0',
    marginTop: 6,
    fontWeight: '600',
  },

  avisosContainer: {
    gap: 16,
    marginVertical: 20,
  },

  cardAviso: {
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: '#D4AF37',
    alignItems: 'center',
  },

  avisoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  acoesContainer: {
    gap: 14,
    marginBottom: 20,
  },

  botaoPrincipal: {
    backgroundColor: '#2A2A2A',
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444444',
    alignItems: 'center',
  },

  textoBotao: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },

  btnSair: {
    paddingVertical: 13,
    alignItems: 'center',
  },

  btnSairTexto: {
    color: '#FF6B6B',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

});