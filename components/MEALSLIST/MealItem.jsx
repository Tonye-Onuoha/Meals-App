import { View, Text, Image, Pressable, StyleSheet, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import MealDetails from "../MealDetails";

function MealItem({ id, title, imageURL, duration, complexity, affordability }) {
    const navigation = useNavigation();

    const selectMealItemHandler = () => navigation.navigate("MealDetail", { mealID: id });

    return (
        <View style={styles.mealItem}>
            <Pressable
                android_ripple={{ color: "#ccc" }}
                style={({ pressed }) => (pressed ? styles.buttonPressed : null)}
                onPress={selectMealItemHandler}>
                <View style={styles.innerContainer}>
                    <View>
                        <Image source={{ uri: imageURL }} style={styles.imageStyle} />
                        <Text style={styles.title}>{title}</Text>
                    </View>
                    <MealDetails duration={duration} complexity={complexity} affordability={affordability} />
                </View>
            </Pressable>
        </View>
    );
}

export default MealItem;

const styles = StyleSheet.create({
    mealItem: {
        margin: 16,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "white",
        elevation: 4,
        backgroundColor: "white", // needed to see the shadow on ios
        shadowColor: "black",
        shadowOpacity: 0.35,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 16,
        overflow: Platform.OS === "android" ? "hidden" : "visible" // prevent ripple effect from overflowing (this will also hide the shadow on ios)
    },
    innerContainer: {
        borderRadius: 8,
        overflow: "hidden"
    },
    buttonPressed: {
        opacity: 0.5
    },
    imageStyle: {
        width: "100%",
        height: 200
    },
    title: {
        margin: 8,
        fontWeight: "bold",
        fontSize: 18,
        textAlign: "center"
    }
});

// Always add a style object to an Image component whose source is via a uri because react native won't display it as it cannot infer its height and width.
