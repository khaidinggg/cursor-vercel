import './style.css'
import { setupCounter } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main class="container">
  <h1>Hello World</h1>
  <button id="counter" type="button"></button>
</main>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
