import FirstMenu from "./FirstMenu";
import SecondMenu from "./SecondMenu";
import LoadingScreen from "./Loading";
import './assets/reset.css';
import './assets/App.css';
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";


export default function App () {
  return (
    <BrowserRouter>

    <Routes>

    <Route path="/" element={<FirstMenu/>} />
    {/* <Route path="/" element={<LoadingScreen/>} /> */}

    </Routes>

    </BrowserRouter>
  );
}