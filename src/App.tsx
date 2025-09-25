import Hello from './Hello'
import { Welcome } from './Welcome'
import { Button, Label } from './Button'
import Card from './Card'
function App() {
    return (
      <div>
        <Hello name="João" idade={30} />
        <Hello name="Maria" idade={25} />
        <Hello name="Carlos" idade={35} />
        <Welcome name="Pedro" />
        <h1>Olá, React</h1>
        <p>Meu primeiro componente funcional</p>

        <Card
          titulo="Primeiro Post"
          descricao="Este é o conteúdo do primeiro post do blog."
          data="25 de setembro de 2025"
        />
        <Card
          titulo="Segundo Post"
          descricao="Aqui está outro post interessante para o blog."
        />
        <Card
          titulo="Terceiro Post"
          descricao="Mais um post para mostrar o componente Card em ação."
          data="20 de setembro de 2025"
        />

        <Button />
        <Label />
      </div>
    )
}
  

export default App
