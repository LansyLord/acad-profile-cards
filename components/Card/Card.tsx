
import { StyleSheet, View, Text } from 'react-native';

export interface CardProps {
    nome: string;
    cargo: string;
    destaque?: boolean;
}

export function Card({ nome, cargo, destaque }: CardProps) {
    return (
        <View style={[styles.card, destaque && styles.cardDestaque]}>
            <View style={styles.avatar}>
                <Text style={styles.iniciais}>
                    {nome[0]}
                </Text>
            </View>
            <View>
                <Text style={styles.nome}>
                    {nome}
                </Text>
                <Text style={styles.cargo}>
                    {cargo}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1e293b',
        padding: 20,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#f94caf',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iniciais: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    nome: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cargo: {
        color: '#94a3b8',
        fontSize: 14,
    },
    cardDestaque: {
        borderWidth: 3,
        borderColor: '#f94caf',
    },
});