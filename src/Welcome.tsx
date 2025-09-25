import React from 'react';

interface WelcomeProps {
  name: string;
}

function Welcome({ name }: WelcomeProps) {
  return <h1>Welcome, {name}!</h1>;
}

export { Welcome };
