import styled, { keyframes } from "styled-components";

export default function FirstMenu() {
    const names = [
        {name: 'Characters'},
        {name: 'Cultural'},
        {name: 'Events'},
        {name: 'Locations'},
        {name: 'Weapons'},
        {name: 'Organizations'},
        {name: 'Unknown'},
        {name: 'Town Report'},
        {name: 'Story'}, 
        {name: 'Tutorial'}
    ]

    return (
        <div>
        <Title> <DatabaseSmallHeader/><Light/> <DatabaseHeader> <Text> Database </Text> </DatabaseHeader> </Title>
        <Menu>
            {names.map(name => <Category name={name.name} />)}
        </Menu>

        <Total> TOTAL </Total>
        </div>
    );
}

function Category(props) {
    return (
        <Options> <Text> {props.name} </Text> </Options>
    );
}

const Text = styled.p`
    margin-left: 10px;
    font-family: Arial, Helvetica, sans-serif;
    color: white;
    font-weight: 400;
    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000;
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
    border-radius: 5px;
    width: 300px;
    flex-wrap: wrap;
    border: 2px solid #37383B;
    &:hover {
        animation-iteration-count: infinite;
        animation-duration: 1s;
        animation-name: ${BeatAnimation};
    }
`
const Menu = styled.div`
    margin-top: 40px;
    margin-left: 50px;
    width: 300px;
    border-radius: 5px;
    opacity: 80%;
    flex-wrap: wrap;
    background-color: #393A45B0;
    border: 2px solid #37383B;
`
const Title = styled.div`
    display: flex;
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
const Total = styled.div`
    margin-top: 40px;
    margin-left: 30%;
    display: flex;
    justify-content: center;
    border-radius: 5px;
    align-items: center;
    height: 42px;
    width: 80px;
    color: #5658A6;
    font-family: "Bebas Neue", sans-serif;
    font-weight: bold;
    font-size: large;
    border: 2px solid #4B4C52;
    text-shadow: -1px -1px 0 #171832, 1px -1px 0 #171832, -1px 1px 0 #171832, 1px 1px 0 #171832;
    background-color: #3A3B46;
`