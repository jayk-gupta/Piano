import Piano from './components/Piano'

/*
  App = page layout only (heading, piano, footer).
  Old version: the markup in ../index.html.

  TODO (Step 3): copy the heading and footer markup from ../index.html
  and convert it to JSX (class -> className, close every tag).
*/
export default function App() {
  return (
    <main>
      <h1 className="placeholder">Heading goes here (Step 3)</h1>
      <Piano />
      <footer className="placeholder">Footer goes here (Step 3)</footer>
    </main>
  )
}
