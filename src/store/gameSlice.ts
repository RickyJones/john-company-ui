// store/gameSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Board, Player } from "../models/GameState";

interface GameState {
  board: Board | null;
}

const initialState: GameState = {
  board: new Board(undefined),
};

export const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    startGame(state, action: PayloadAction<Player[]>) {
      state.board = new Board(action.payload);
    },

    addPlayer(state, action: PayloadAction<Player>){
      //state.board.AddPlayer(action.payload);
      let bc = state.board.clone();
      bc.AddPlayer(action.payload);

      state.board = bc;

      updateBoard(state, board => board.AddPlayer(action.payload));
    },

    setupScenario(state, action: PayloadAction<Function>) {
        state.board.ScenarioSetup(action.payload);
    },

    setChairman(state, action: PayloadAction<number>) {
      if (!state.board) return;
      const player = state.board.players[action.payload];
      state.board.chairman.setChairman(player, state.board);
    },

    increaseDebt(state, action: PayloadAction<number>) {
      if (!state.board) return;
      state.board.chairman.increaseCompanyDebt(state.board, action.payload);
    }
  },
});

export const { startGame, setChairman, increaseDebt, setupScenario, addPlayer } = gameSlice.actions;
function updateBoard(state: any, fn: (b: Board) => void) {
  const clone = state.board.clone();
  fn(clone);
  state.board = clone;
}

export default gameSlice.reducer;
