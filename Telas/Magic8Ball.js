import React, {useState} from 'react'
import {View, Text, Image, Button, StyleSheet} from 'react-native'
import Rodape from '../Componentes/Rodape'

export default function Magic8Ball({route}) {
    const [respostaVisivel, setRespostaVisivel] = useState(false)
    const [textoResposta, setTextoResposta] = useState('')

    const consultarBola = function() {
        if(respostaVisivel) {
            setTextoResposta('')
        } else {
            const respostas = [
                "Sim, definitivamente.",
                "Pode contar com isso.",
                "Sem dúvida.",
                "As perspectivas são boas.",
                "Tudo indica que sim.",
                "Não conte com isso.",
                "Minha resposta é não.",
                "Minhas fontes dizem não.",
                "As perspectivas não são tão boas.",
                "Muito duvidoso.",
                "Pergunte novamente mais tarde.",
                "Melhor não te dizer agora.",
                "Não é possível prever agora.",
                "Concentre-se e pergunte novamente."
            ]
            var posicao = Math.floor(Math.random() * respostas.length)
            setTextoResposta(respostas[posicao])
        }
        setRespostaVisivel(!respostaVisivel)
    }

    return (
         <View style={styles.container}>
            <Text style={styles.titulo}>
                Olá {route.params ? route.params.nome : 'Visitante'}, faça sua pergunta!
            </Text>
            
            { respostaVisivel ? 
                <Image style={styles.imagem} source={require('../assets/magic8ball_resposta.png')}/> 
                : 
                <Image style={styles.imagem} source={require('../assets/magic8ball_inicio.png')} />
            }

            <Text style={styles.resposta}>{textoResposta}</Text>

            <Button
                title={respostaVisivel ? 'Perguntar Novamente' : 'Consultar a Bola'}
                onPress={()=>consultarBola()}
                color="#3A3A3A"
            />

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
        backgroundColor: '#1E1E1E', 
        justifyContent: 'center',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#FFFFFF',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    imagem: {
        width: 250,
        height: 250,
        marginBottom: 20,
    },
    resposta: {
        fontSize: 20,
        textAlign: 'center',
        marginBottom: 30,
        color: '#FFFFFF',
        fontWeight: 'bold',
        height: 50,
        paddingHorizontal: 15,
    }
})