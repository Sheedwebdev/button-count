import React  from 'react';
import styled from 'styled-components';
import ButtonCount from '../ButtonCount';

  function App() {
    return (
      <Wrapper>
        <ButtonCount />
      </Wrapper>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100vw;
    height: 100vh;
    justify-content: center;
    align-items: center;
  `;

export default App;