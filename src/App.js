import React from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import TodoList from './features/todos/TodoList';
import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
    padding: 20px;
  }
`;

function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <div className="App">
        <TodoList />
      </div>
    </Provider>
  );
}

export default App;
