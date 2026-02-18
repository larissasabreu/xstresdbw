import { styled,  keyframes } from "styled-components";
import DownArrow from './assets/caret-down-outline.svg';
import UpArrow from './assets/caret-up-outline.svg';
import './assets/ionicon.css'

export default function SecondMenu() {
    const names = [
        {name: 'Ernest Luist'},
        {name: 'Aizen Magus'},
        {name: 'Aoi Uzuki'},
        {name: 'Alby'},
        {name: 'Abel'},
        {name: 'Albedo Piazolla'},
        {name: 'Alexei'},
        {name: 'Allen Ridgeley'},
        {name: 'Andrew Chereknov'}, 
        {name: 'Wilhelm'},
        {name: 'Bunnie'},
        {name: 'Voyager'},
        {name: 'Erich Waber'}
    ]

    return (
        <div>
        <Title> <DatabaseSmallHeader/><Light/> <DatabaseHeader> <Text> Characters </Text> </DatabaseHeader> </Title>

        <Header> <Text2> LIST </Text2></Header>
        <Menu>
            {names.map(name => <Category key={name.name} name={name.name} />)}
        </Menu>
        <Information>
           <Text2> Details </Text2>
        </Information>
        </div>
    )
}

function Category(props) {
    return (
        <Options> <Text> {props.name} </Text> </Options>
    );
}

const Title = styled.div`
    display: flex;
`
const Text = styled.p`
    margin-left: 10px;
    font-family: Arial, Helvetica, sans-serif;
    color: white;
    font-weight: 400;
    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
`
const Text2 = styled.p`
    margin-left: 10px;
    font-family: "Bebas Neue", sans-serif;
    color: #5658A6;
    font-weight: 400;
    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
`

const DatabaseHeader = styled.div`
    width: 300px;
    height: 42px;
    background-color: #393A45B0;
    border: 2px solid #37383B;
    display: flex;
    border-radius: 5px;
    opacity: 80%;
    align-items: center;
`
const Light = styled.div`
    background-color: #CFC4E9;
    border: 2px solid #5C3365;
`
const DatabaseSmallHeader = styled.div`
    height: 42px;
    width: 40px;
    background-color: #3A3B46;
    border: 2px solid #37383B;
`

const Menu = styled.div`
    margin-left: 50px;
    overflow-y: scroll;
    overflow-x: hidden;
    width: 533px;
    flex-wrap: wrap;
    height: 545px;
    opacity: 80%;
    flex-wrap: wrap;
    background-color: #393A45B0;
    border: 2px solid #37383B;
    &::-webkit-scrollbar {
        background-color: black;
        border: 3px solid #4D5061 ;
    } &::-webkit-scrollbar-thumb {
        background-color: #4D5061;
        border: 3px solid black;
    } &::-webkit-scrollbar-button {
        background-color: #4D5061;
        display: block;
    } &::-webkit-scrollbar-button:single-button:vertical:decrement {
        height: 16px;
        width: 16px;
        border-color: black;
        background-image: url(${UpArrow});
    } &::-webkit-scrollbar-button:single-button:vertical:increment {
        height: 16px;
        width: 16px;
        border-color: black;
        background-image: url(${DownArrow});
        filter: invert(35%) sepia(8%) saturate(4174%) hue-rotate(201deg) brightness(94%) contrast(84%);
}
`

const BeatAnimation = keyframes`
    100% {background-color: #4678739D;}
    50% {background-color: #467873;}
    0% {background-color: #4678739D;}
`

const Options = styled.div`
    height: 42px;
    cursor: pointer;
    display: flex;
    align-items: center;
    width: 533px;
    flex-wrap: wrap;
    border: 2px solid #37383B;
    &:hover {
        animation-iteration-count: infinite;
        animation-duration: 1s;
        animation-name: ${BeatAnimation};
    }
`
const Header = styled.div`
    margin-top: 40px;
    margin-left: 50px;
    height: 10px;
    width: 533px;
    font-size: 10px;
    background-color: #393A45B0;
    border: 2px solid #37383B;
    font-weight: bold;
    border: 2px solid #37383B;
    border-radius: 2px;
`

const Information = styled.div`
    position: fixed;
    right: 180px;
    top: 60px;
    width: 297px;
    height: 316px;
    background-color: #37383B;
    background-color: #393A45B0;
    border: 2px solid #37383B;
`