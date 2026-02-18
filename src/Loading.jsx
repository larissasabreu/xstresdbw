import Loading from './assets/loading.png'
import styled, { keyframes } from 'styled-components'

export default function LoadingScreen() {
    return(
        <Screen>
        <AnimationScreen>
        <img src={Loading} alt='load' height='500px' width='700px'/>
        </AnimationScreen>
        </Screen>
    )
}

const Screen = styled.div`
    flex-wrap: wrap;
    display: flex;
    justify-content: center;
    align-items: center;
`

const BeatAnimation = keyframes`
    100% {opacity: 100%;}
    50% {opacity: 40%;}
    0% {opacity: 100%;}
`
const AnimationScreen = styled.div`
    animation-iteration-count: infinite;
    animation-duration: 1s;
    animation-name: ${BeatAnimation};
`
