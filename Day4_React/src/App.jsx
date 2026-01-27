import EventTasks from "./eventtask";
import JSXTasks from "./jsxtask";
import SpreadTasks from "./spreadtask";
import DestructuringTasks from "./destructuringtask";

function App() {
  return (
    <>
      <JSXTasks />
      <hr/>
      <EventTasks />
      <hr/>
      <SpreadTasks />
      <hr/>
      <DestructuringTasks />
    </>
  );
}

export default App;