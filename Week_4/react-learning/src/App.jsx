import Counter from "./components/counter";
import Card from "./components/card";
import List from "./components/list";

function App() {
  return (
    <>
      <Counter />
      <Card title="React" description="Frontend Library" />
      <Card title="FastAPI" description="Backend Framework" />
      <Card title="PostgreSQL" description="Database" />
      <List />
    </>
  );
}

export default App;