import React, { ReactNode } from 'react';
import { Provider } from "react-redux";
import { store } from "./store/store";
import './App.css';
import { Presidency } from './components/presidency';
import { Console } from './components/console';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Console />
    </Provider>
  );
};


export default App;
