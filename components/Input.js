/*
* File: Input.js
* Author: Kövesdi Ákos
* Copyright: 2026, Kövesdi Ákos
* Group: Szoft II-N
* Date: 2026-04-08
* Github: https://github.com/Akreez/
* Licenc: MIT
*/
import { StyleSheet, Text, View, TextInput } from 'react-native'

const Input = ({title, onChangeText, value}) => {
  return (
    <View>
      <Text style={styles.title}>{title}</Text>
      <TextInput style={styles.input} title={title} onChangeText={onChangeText} value={value} />
    </View>
  )
}

export default Input

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        color: '#000',
    },
    input: {
        borderColor: 'blue',
        borderWidth: 1,
        borderRadius: 3,
        backgroundColor: 'white',
        fontSize: 24,
    }
})