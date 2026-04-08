/*
* File: CustomButton.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { StyleSheet, Text, TouchableHighlight } from 'react-native'

const CustomButton = ({onPress, title}) => {
  return (
    <TouchableHighlight
        style={styles.button}
        onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </TouchableHighlight>
  )
}

export default CustomButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#4f87c2',
        marginTop: 5,
        padding: 5,
        borderRadius: 5,
        // boxShadow: '5px 5px 5px navy'
    },
    title: {
        fontSize: 24,
        color: 'white',
        textAlign: 'center',
        fontWeight: 'bold',
    },
})