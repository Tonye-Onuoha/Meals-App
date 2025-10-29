import { View, Text, FlatList, StyleSheet } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";

// renderItem functions can be created either inside or outside the component function as it isn't necessarry
//  that it's recreated whenever the component rerenders.

function CategoriesScreen({ navigation }) {
    const renderCategoryItem = ({ item, index }) => {
        const pressHandler = () => navigation.navigate("MealsOverView", { categoryId: item.id });
        return <CategoryGridTile title={item.title} color={item.color} onPress={pressHandler} />;
    };
    return (
        <FlatList
            data={CATEGORIES}
            renderItem={renderCategoryItem}
            numColumns={2}
            columnWrapperStyle={styles.rowWrapper}
        />
    );
}

export default CategoriesScreen;

// You can also use the "useNavigation()" hook to access the parameters, especially when you need access to the navigation object on a nested component
// that is not directly registered as a screen.
// import { useNavigation } from "@react-navigation/native";

const styles = StyleSheet.create({
    rowWrapper: {
        justifyContent: "space-between"
    }
});
