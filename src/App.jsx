import List from "./List";

function App() {
  const fruits = [{id: 1, name : "apple", cal : 95},
         {id: 2, name : 'orange', cal : 105}, {id: 3,name : 'banana', cal : 90}]
    
  return (
  <>
  <List items = {fruits} category="fruits"></List>
  </>
  );

}

export default App
