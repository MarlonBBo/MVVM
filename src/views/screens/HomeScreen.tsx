import { ActivityIndicator, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { CharacterComponent } from "../components/CharacterComponent";
import { useEffect, useState } from "react";
import { useCharacterViewModel } from "@/src/viewmodels/useCharacterViewModel";

export function HomeScreen() { 
    const { characters, loading, loadCharacters } = useCharacterViewModel();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        loadCharacters();
    }, []);

    if (loading) {
        return (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#4A90E2" />
                    <Text style={styles.loadingText}>Carregando personagens...</Text>
                </View>
        );
    }
    if (!characters || characters.length === 0) {
        return (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Nenhum personagem encontrado</Text>
                </View>
        );
    }
    
    const currentCharacter = characters[index];
    if (!currentCharacter) {
        return (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Personagem não encontrado</Text>
                </View>
        );
    }

    const canGoLeft = index > 0;
    const canGoRight = index < characters.length - 1;

    return (    
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Rick and Morty</Text>
                    <Text style={styles.headerSubtitle}>
                        {index + 1} de {characters.length}
                    </Text>
                </View>
                
                <CharacterComponent character={currentCharacter} />
                
                <View style={styles.controlsContainer}>
                    <TouchableOpacity 
                        style={[styles.button, styles.buttonLeft, !canGoLeft && styles.buttonDisabled]}
                        onPress={() => setIndex(prev => Math.max(0, prev - 1))}
                        disabled={!canGoLeft}
                    >
                        <Text style={[styles.buttonText, !canGoLeft && styles.buttonTextDisabled]}>
                            ← Anterior
                        </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                        style={[styles.button, styles.buttonRight, !canGoRight && styles.buttonDisabled]}
                        onPress={() => setIndex(prev => Math.min(characters.length - 1, prev + 1))}
                        disabled={!canGoRight}
                    >
                        <Text style={[styles.buttonText, !canGoRight && styles.buttonTextDisabled]}>
                            Próximo →
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F7FA',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#7F8C8D',
        fontWeight: '500',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F7FA',
        padding: 20,
    },
    errorText: {
        fontSize: 18,
        color: '#E74C3C',
        textAlign: 'center',
        fontWeight: '600',
    },
    header: {
        backgroundColor: '#4A90E2',
        padding: 20,
        paddingTop: 40,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#E8F4F8',
        fontWeight: '500',
    },
    controlsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 20,
        paddingBottom: 30,
    },
    button: {
        backgroundColor: '#4A90E2',
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 25,
        minWidth: 120,
        alignItems: 'center',
        shadowColor: '#4A90E2',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6,
    },
    buttonLeft: {
        marginRight: 10,
    },
    buttonRight: {
        marginLeft: 10,
    },
    buttonDisabled: {
        backgroundColor: '#BDC3C7',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    buttonTextDisabled: {
        color: '#7F8C8D',
    },
});