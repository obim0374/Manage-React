import NavigationBar from "./components/NavigationBar";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";
import Section4 from "./components/Section4";
import Footer from "./components/Footer";
import tablet from "./Resources/images/bg-tablet-pattern.svg"

function App() {
  return (
  <div className="App md:flex lg:flex-col  bg-gray-50">
        <header className="h-[100vh] md:h-auto flex flex-col gap-20 mb-[80px] md:mb-[10px] px-[20px] py-[50px] md:px-[150px] md:py-[50px]">
            <NavigationBar/>
            <Section1/>
        </header>

      <main>
        <Section2/>

        <Section3/>

        <Section4/>

      </main>

      <Footer/>
        
    </div>
  );
}

export default App;
