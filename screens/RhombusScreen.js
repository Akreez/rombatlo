/*
* File: RhombusScreen.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'
import { useState } from 'react'
import Input from '../components/Input'
import CustomButton from '../components/CustomButton'
import { calcArea } from '../utils/AreaCalc'

const RhombusScreen = ({navigation}) => {
    const [ediagonal, setEdiagonal] = useState(0)
    const [fdiagonal, setFdiagonal] = useState(0)
    const [area, setArea] = useState(0)

    function startCalc(){
        // console.log("Számítás")
        const result = calcArea(
            Number(ediagonal), Number(fdiagonal)
        )
        setArea(result.toFixed(2))
    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RhombusScreen</Text>
      <Input 
        title="e átló:"
        onChangeText={ediagonal => setEdiagonal(ediagonal)}
      />
      <Input 
        title="f átló:"
        onChangeText={fdiagonal => setFdiagonal(fdiagonal)}
      />

      <CustomButton 
        title="Számít"
        onPress={() => startCalc()}
      />

      <Input 
        title="Terület:"        
        value={area}
      />
    </View>
  )
}

export default RhombusScreen

const styles = StyleSheet.create({
    container: {
        margin: 15,
        padding: 15,
        backgroundColor: 'lightblue',
        borderRadius: 3,
    },
    title: {
        fontSize: 32,
        color: '#0000',
    },
})