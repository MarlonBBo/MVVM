import { Character } from "@/src/models/Character";
import { Image, Text, View, StyleSheet } from "react-native";

export function CharacterComponent({ character }: { character: Character }) {
    if (!character) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>No character found</Text>
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Image 
                    testID="character-image"
                    source={{ uri: character.image }} 
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{character.name}</Text>
                <View style={styles.detailRow}>
                    <Text style={styles.label}>Espécie:</Text>
                    <Text style={styles.value}>{character.species}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.label}>Localização:</Text>
                    <Text style={styles.value}>{character.location.name}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 20,
        margin: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        alignItems: 'center',
    },
    imageContainer: {
        marginBottom: 20,
        borderRadius: 100,
        overflow: 'hidden',
        borderWidth: 4,
        borderColor: '#4A90E2',
        shadowColor: '#4A90E2',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5,
    },
    image: {
        width: 150,
        height: 150,
    },
    infoContainer: {
        width: '100%',
        alignItems: 'center',
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 16,
        textAlign: 'center',
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        width: '100%',
        justifyContent: 'center',
    },
    label: {
        fontSize: 16,
        color: '#7F8C8D',
        fontWeight: '600',
        marginRight: 8,
    },
    value: {
        fontSize: 16,
        color: '#2C3E50',
        fontWeight: '500',
    },
    errorText: {
        fontSize: 18,
        color: '#E74C3C',
        textAlign: 'center',
    },
});