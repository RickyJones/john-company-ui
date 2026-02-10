// store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import gameReducer from "./gameSlice";
import { use } from "react";

export const store = configureStore({
  reducer: {
    game: gameReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// example of use


// import { useDispatch, useSelector } from "react-redux";
// import { RootState, AppDispatch } from "../store/store";
// import { startGame, setChairman, increaseDebt } from "../store/gameSlice";

// export function GameControls() {
//   const dispatch = useDispatch<AppDispatch>();
//   const board = useSelector((state: RootState) => state.game.board);

//   return (
//     <div>
//       <button onClick={() => dispatch(startGame([{ family: { name: "Smith", colour: "red" } } as any]))}>
//         Start Game
//       </button>

//       <button onClick={() => dispatch(setChairman(0))}>
//         Set Chairman
//       </button>

//       <button onClick={() => dispatch(increaseDebt(2))}>
//         Increase Debt
//       </button>

//       <pre>{JSON.stringify(board, null, 2)}</pre>
//     </div>
//   );
// }


