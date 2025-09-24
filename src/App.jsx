import { Suspense } from 'react';
import './App.css'
import Buttons from './components/buttons/Buttons';
import Carts from './components/carts/Carts';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Reviews from './components/reviews/Reviews';

const reviewerPromise = fetch('./data.json').then(res=>res.json())

function App() {

  return (
    <>

    <Navbar/>

    <Carts/>
    <Buttons/>

    <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <Reviews reviewerPromise={reviewerPromise}/>
    </Suspense>


    <Footer/>

    </>
  )
}

export default App
