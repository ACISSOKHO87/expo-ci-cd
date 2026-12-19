import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function AboutScreen() {
    return (
        <View className="flex-1 bg-background justify-center items-center">
            <Text style={styles.text}>About Screen</Text>
            <Link href="/" style={styles.button}>
                Go to Home screen
            </Link>
        </View>
    );
}

// style={styles.container}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#25292e",
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        color: "#fff",
    },
    button: {
        fontSize: 20,
        textDecorationLine: "underline",
        color: "#fff",
    },
});
