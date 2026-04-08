/*
* File: AboutScreen.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'

const AboutScreen = ({navigation}) => {
  return (
    <View>
      <Text style={styles.title}>Kövesdi Ákos</Text>
      <Text style={styles.title}>II-N</Text>
      <Text style={styles.title}>2026-04-08</Text>
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        textAlign: 'center',
    }
})