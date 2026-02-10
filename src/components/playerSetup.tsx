import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { Family, Player } from "../models/GameState";
import { startGame, setChairman, increaseDebt, setupScenario, addPlayer } from "../store/gameSlice";

type PlayerFamilyProps = {
  playerNumber: number;
  onCreated: (player: Player)=>void;
};


export const PlayerFamily = ({playerNumber, onCreated} :PlayerFamilyProps) => {
     const board = useSelector((state: RootState) => state.game.board);
     let [family, setFamily] = useState('');

     let onFamSelected = (familyName: string) => {
        let player = new Player({ name: familyName, colour: 'blue'} as Family);
   
        onCreated(player);
     };

    //  let [playerNumber, onCreated] = this.props;

    return <>
    <label>Player {playerNumber}</label>
    <label>Select a family</label>
    <select onChange={(e) => {onFamSelected(e.target.value)}}>
        {board.allFamilyNames?.map(f => <option value={f}>{f}</option>)}
    </select>
    </>
}

///take a look at this as a solution....
// import { useState } from "react";
// import { PlayerFamily } from "./PlayerFamily";
// import { Player } from "../models/GameState";

export const PlayerSetup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const board = useSelector((state: RootState) => state.game.board);

  const [numPlayers, setNumPlayers] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [createdPlayers, setCreatedPlayers] = useState<Player[]>([]);

  const handlePlayerCreated = (player: Player) => {
    dispatch(addPlayer(player));
    setCreatedPlayers(prev => {
      const updated = [...prev];
      updated[currentIndex] = player;
      return updated;
    });

    // Move to next player
    setCurrentIndex(prev => prev + 1);
  };

  return (
    <>
      {numPlayers === 0 && (
        <>
          <label>How many players?</label>
          <select onChange={(e) => setNumPlayers(Number(e.target.value))}>
            <option value={0}>Select...</option>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
          </select>
        </>
      )}

      {numPlayers > 0 && currentIndex < numPlayers && (
        <PlayerFamily
          playerNumber={currentIndex + 1}
          onCreated={handlePlayerCreated}
        />
      )}

      {numPlayers > 0 && currentIndex === numPlayers && (
        <>
          <h3>All players created</h3>
          <button onClick={() => console.log("Players:", createdPlayers)}>
            Start Game
          </button>
        </>
      )}
    </>
  );
};
