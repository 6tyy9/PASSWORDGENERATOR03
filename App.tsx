import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import * as Yup from 'yup'

const PaswordSchema = Yup.object().shape({
 passwordLength: Yup.number().min(8, 'Should be atleast 8 characters').max(16, 'Should be utmost 16 characters').required('Length is required'),
})
export default function App() {
  return (
    <View>
      <Text>App</Text>
    </View>
  )
}

const styles = StyleSheet.create({})