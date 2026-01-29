import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CounterApp from './State-Events/counter_app'
import ToggleButton from './State-Events/toggle_btn'
import TextInput from './State-Events/text_input'
import ThemeSwitcher from './State-Events/theme_swticher'
import ColorPicker from './State-Events/color_picker'
import ImageToggle from './State-Events/img_toggle'
import ClickTracker from './State-Events/click_tracker'
import PasswordToggle from './State-Events/password_toggle'
import QuoteGenerator from './State-Events/rdm_quote_gen'
import TrafficLight from './State-Events/trafficlight_sim'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <CounterApp />
      <ToggleButton />
      <TextInput />
      <ThemeSwitcher />
      <br />
      <ColorPicker />
      <br />
      <ImageToggle />
      <br />
      <ClickTracker />
      <br />
      <PasswordToggle />
      <br />
      <QuoteGenerator />
      <br />
      <TrafficLight />
    </div>
  )
}

export default App
