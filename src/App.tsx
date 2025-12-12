
import "./App.css";
import MyAccordion from "./components/Accordion/Accordion";
import MyCheckbox from "./components/Checkbox/Checkbox";
import MyDialog from "./components/Dialog/Dialog";
import MyMenuBar from "./components/Menubar/Menubar";
import Popovers from "./components/Popover/Popover";
import MyRadioGroup from "./components/Radio/Radio";
import MySelect from "./components/Select/Select";
import MySlider from "./components/Slider/Slider";
import MySwitch from "./components/Switch/Switch";
import MyToast from "./components/Toast/Toast";

function App() {
  return (
    <>
      <h1>Welcome</h1>
      <Popovers />
      <br />
      <br />
      <MySwitch text={"Opção 1"}/>
      <MySwitch text={"Opção 2"}/>
      <br />
      <br />
      <MySlider/>
      <br />
      <br />
      <MyCheckbox/>
      <br />
      <br />
      <MyRadioGroup/>
      <br />
      <br />
      <MySelect/>
      <br />
      <br />
      <MyToast/>
      <br />
      <br />
      <MyAccordion/>
      <br />
      <br />
      <MyDialog/>
      <br />
      <br />
      <MyMenuBar/>
    </>
  );
}

export default App;
