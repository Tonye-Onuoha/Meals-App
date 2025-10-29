import { View, Text, FlatList, StyleSheet } from "react-native";
import MealItem from "./MealItem";

function MealsList({ mealData }) {
    const renderMealItem = ({ item }) => (
        <MealItem
            id={item.id}
            title={item.title}
            imageURL={item.imageUrl}
            duration={item.duration}
            complexity={item.complexity}
            affordability={item.affordability}
        />
    );

    return (
        <View style={styles.container}>
            <FlatList data={mealData} renderItem={renderMealItem} />
        </View>
    );
}

export default MealsList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15
    }
});
