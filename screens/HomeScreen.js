/*
* File: HomeScreen.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { StyleSheet, Text, View, Button } from 'react-native'
import CustomButton from '../components/CustomButton'

const HomeScreen = ({navigation}) => {
  return (
    <View>
        <Text style={styles.title}> Rombusz területének számítása két átlója segítségével</Text>

        <View style={styles.buttonBox}>
            <CustomButton title="Rombusz" onPress={() => navigation.navigate('Rhombus')}/>
        </View>

        <View style={styles.buttonBox}>
            <CustomButton title="Névjegy" onPress={() => navigation.navigate('About')}/>
        </View>

    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    title: {
      fontSize: 24,
      color: '#000',
      textAlign: 'center',
    },
})