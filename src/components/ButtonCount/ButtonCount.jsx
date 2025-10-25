import React  from 'react';
import styled from 'styled-components';

  function ButtonCount() {
    console.log("Button Rendered");
    const buttonRef = React.useRef(0);

    function handleClick() {
      buttonRef.current += 1; 
      console.log(`You Clicked ${buttonRef.current} Times`);
    }
    return (
      <>
        <Heading>Secretly Show the Click Counts</Heading>
        <Button onClick={handleClick}>Click Me</Button>
      </>
    );
  }

  const Heading = styled.h1`
    font-size: 2rem;
  `

  const Button = styled.button`
    background-color: hsl(45deg 100% 50%);
    font-weight: 600;
    font-size: 1.25rem;
    border-radius: 15px;

    &:hover {
      background-color: hsl(0deg 0% 0%);
      color: hsl(0deg 0% 100%);
    }
  `
export default ButtonCount;