import { useState } from 'react';
import { FlatList, Stylesheet, } from 'react-native';
import { CATEGORIES } from '../data/DataNyana';
import CategoryGridTile from '../components/CategoryGridTile';


export default function CategoriesScreen({navigation}){
  const renderCategoryItem = (itemData) =>{ 
    const pressHandler = () => 
      {navigation.navigate('MealOverview', {categoryID: itemData.item.id })}; 
  return <CategoryGridTile title={itemData.item.title} 
    color={itemData.item.color} onPress={pressHandler}/>}

    return <FlatList 
    data={CATEGORIES} 
    keyExtractor={(item) => item.id} 
    renderItem={renderCategoryItem} 
    numColumns={2}
    />
}
