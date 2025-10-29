import { useEffect } from "react";
import MealItem from "../components/MEALSLIST/MealItem";
import MealsList from "../components/MEALSLIST/MealsList";
import { MEALS, CATEGORIES } from "../data/dummy-data";

function MealsOverviewScreen({ route, navigation }) {
    const categoryID = route.params.categoryId;

    const displayedMeals = MEALS.filter((meal) => meal.categoryIds.indexOf(categoryID) >= 0);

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

    useEffect(() => {
        const categoryTitle = CATEGORIES.find((category) => category.id === categoryID).title;
        navigation.setOptions({ title: categoryTitle });
    }, [navigation, categoryID]);

    return <MealsList mealData={displayedMeals} />;
}

export default MealsOverviewScreen;

// You can also use the "useRoute()" hook to access the parameters, especially when you need access to the route object on a nested component
// that is not directly registered as a screen.
// import { useRoute } from '@react-navigation/native';
// We could have also used "useLayoutEffect" here instead to fire some side effect before the browser changes the screen, as opposed to useEffect that
// executes after a screen update.
// To avoid error logs, always execute navigation.setOptions as a sideEffect.
