import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { startGame, setChairman, increaseDebt, setupScenario } from "../store/gameSlice";
import {useState} from 'react';
import { PlayerSetup } from "./playerSetup";

export const Console =() => {
const dispatch = useDispatch<AppDispatch>();
 const board = useSelector((state: RootState) => state.game.board);
 const [scenario, setScenario] = useState("");

 return <PlayerSetup/>

    // let scenarioSelected = () => {
    //     dispatch(setupScenario(board.SeventeenTenScenarioSetup))
    // };

    // let scenarioSelectComp = <>
    // <p>Select scenario</p>
    // <select value={scenario} onChange={(e) => setScenario(e.target.value)}>
    //     <option value="1710">1710</option>
    // </select>
    // <button onClick={scenarioSelected}>Next</button>
    // </>;

    // let currentComp = <></>;

    //     currentComp = scenarioSelectComp
    

    // return currentComp;
}