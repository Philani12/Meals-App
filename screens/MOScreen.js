import { FlatList, StyleSheet, Text, View } from 'react-native'
import { useLayoutEffect } from 'react';
import { MEALS, CATEGORIES } from '../data/DataNyana'
import MealItem from '../components/MealItem'

export default function MOScreen({route, navigation}){
const catID = route.params.categoryID
const renderMealItem = (itemData)=>{
  const mealItemProps = {title: itemData.item.title, id: itemData.item.id, imageUrl: itemData.item.imageUrl, affordability: itemData.item.affordability, complexity: itemData.item.complexity, duration: itemData.item.duration}
  return <MealItem {...mealItemProps}/>
};
const displayedMeals = MEALS.filter((mealItem) => {
  return mealItem.categoryIds.indexOf(catID) >=0;
});

useLayoutEffect(() => {
    const categoryTitle = CATEGORIES.find(
      (category) => category.id === catID
    ).title;

    navigation.setOptions({
      title: categoryTitle,
    });
  }, [catID, navigation]);

  return (
    <View style={styles.container}>
      <FlatList data={displayedMeals} keyExtractor={(item)=> item.id} renderItem={renderMealItem}/>
    </View>
  )
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  padding: 16,
}
});