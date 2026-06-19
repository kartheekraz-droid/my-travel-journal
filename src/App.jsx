import Header from "../component/Header"
import Entry from "../component/Entry"
import data from "../data.js"
export default function App()



{
const entryElements = data.map((entry) => {
  return (<Entry
    key={entry.id}
    {...entry}
  />
) 


})
  return (
    <div className="app">
      <Header />
      <main className="container">
      
        {entryElements}   
</main>
    </div>
  )
}