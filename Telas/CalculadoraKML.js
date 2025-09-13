import React, {useState} from 'react'
import {View, Text, Button, StyleSheet, Alert} from 'react-native'
import Form from '../Componentes/Form'
import Rodape from '../Componentes/Rodape'

export default function CalculadoraKML() {
    const [litros, setLitros] = useState(null)
    const [km, setKm] = useState(null)
    
    const [media, setMedia] = useState(0)
    const [aparece, setAparece] = useState(false)

    const calcularMedia = function() {
        if (litros > 0 && km > 0) {
            const resultado = km / litros
            setMedia(resultado.toFixed(2)) 
            setAparece(true) 
        } else {
            Alert.alert("Erro", "Por favor, insira valores válidos e maiores que zero.")
            setAparece(false)
        }
    }

    return (
        <View style={styles.container}>
            <Form 
                texto='Litros abastecidos: ' 
                funcao={setLitros} 
            />
            <Form 
                texto='Quilômetros rodados: ' 
                funcao={setKm}
            />
            
            <Button 
                title='Calcular Média'
                onPress={()=>calcularMedia()}
                color="#008000"
            />

            {aparece ? <Text style={styles.resultado}>O consumo do veículo é de {media} km/l</Text> : null}

            <Rodape 
                img1={require('../assets/icone_8ball.png')}
                img2={require('../assets/icone_gasolina.png')}      
            />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 80, 
  },
  resultado: {
    fontSize: 20,
    marginTop: 20,
    color: '#008000',
    fontWeight: 'bold',
  },
})