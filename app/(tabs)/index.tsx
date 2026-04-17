import { StyleSheet, View, Text } from 'react-native';
import { Card } from '@/components/Card/Card';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>
          Meu App
        </Text>
      </View>

      {/* Conteúdo */}
      <View style={styles.content}>
        <Card nome="Ana" cargo="Designer" />
        <Card nome="Bruno" cargo="Desenvolvedor" destaque={true} />
        <Card nome="Luiz Felipe" cargo="Engenheiro de Software" destaque={true} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#f94caf',
    padding: 20,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ffff00'
  },
});
