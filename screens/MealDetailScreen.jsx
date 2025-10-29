import { useContext, useEffect } from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { MEALS } from "../data/dummy-data";
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MEALDETAIL/Subtitle";
import List from "../components/MEALDETAIL/List";
import { FavoritesContext } from "../store/context/favorites-context";
import IconButton from "../components/IconButton";

function MealDetailScreen({ route, navigation }) {
    const { ids, addFavorite, removeFavorite } = useContext(FavoritesContext);

    const mealID = route.params.mealID;

    const mealIsFavorite = ids.includes(mealID);

    const selectedMeal = MEALS.find((meal) => meal.id === mealID);

    const changeFavoriteStatusHandler = () => {
        if (mealIsFavorite) removeFavorite(mealID);
        else addFavorite(mealID);
    };

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <IconButton
                    iconName={mealIsFavorite ? "star" : "star-outline"}
                    iconColor="white"
                    onPress={changeFavoriteStatusHandler}
                />
            )
        });
    }, [navigation, changeFavoriteStatusHandler]);

    return (
        <ScrollView style={styles.rootContainer}>
            <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />
            <Text style={styles.title}>{selectedMeal.title}</Text>
            <MealDetails
                duration={selectedMeal.duration}
                complexity={selectedMeal.complexity}
                affordability={selectedMeal.affordability}
                textStyle={styles.detailText}
            />
            <View style={styles.listOuterContainer}>
                <View style={styles.listContainer}>
                    <Subtitle>Ingredients</Subtitle>
                    <List data={selectedMeal.ingredients} />
                    <Subtitle>Steps</Subtitle>
                    <List data={selectedMeal.steps} />
                </View>
            </View>
        </ScrollView>
    );
}

export default MealDetailScreen;

const styles = StyleSheet.create({
    rootContainer: {
        marginBottom: 32
    },
    image: {
        width: "100%",
        height: 350
    },
    title: {
        fontWeight: "bold",
        fontSize: 24,
        margin: 8,
        textAlign: "center",
        color: "white"
    },
    detailText: {
        color: "white"
    },
    listOuterContainer: {
        alignItems: "center"
    },
    listContainer: {
        width: "80%"
    }
});
