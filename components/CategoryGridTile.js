import { Pressable, Text, StyleSheet, View } from 'react-native';


export default function CategoryGridTile({title, color, onPress}){


    return (
        <View style={styles.gridItem}>
            <Pressable 
            android_ripple={{color: '#ccc'}} 
            style={({pressed}) => [styles.onPress, pressed ? styles.afterPress : null]}
            onPress={onPress}>
                <View style={[styles.innerContainer, {backgroundColor: color}]}>
                    <Text style={styles.title}> {title}</Text>
                </View>
            </Pressable>
        </View>
    );
} 


const styles = StyleSheet.create({
    gridItem: {
        flex: 1,
        margin: 16,
        height: 160,
        borderRadius: 8,
        elevation: 4,
    },
    onPress: {
        flex: 1
    },
    afterPress: {
        opacity: 0.5
    },
    innerContainer:{
        flex: 1,
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
    },
});